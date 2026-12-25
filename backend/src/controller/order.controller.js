import mongoose from "mongoose";
import Stripe from "stripe";
import Order from "../../db/models/order.model.js";
import User from "../../db/models/user.model.js";
import Food from "../../db/models/food.model.js";
import { DELIVERY_CENTS, priceOrder, toCents } from "../utils/pricing.js";
import "dotenv/config";

const AWAITING_PAYMENT = 'Awaiting Payment';

// ── helpers ──────────────────────────────────────────────────────
const getStripe = () => new Stripe(process.env.STRIPE_SECRET_KEY);

// Only the dish ids and quantities come from the browser. Names and prices come from the database.
const loadItems = async (items) => {
  const quantities = new Map();
  for (const item of items) {
    const id = String(item?._id);
    const quantity = item?.quantity;
    if (!mongoose.isValidObjectId(id) || !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error('Your cart has an item we could not read');
    }
    quantities.set(id, (quantities.get(id) || 0) + quantity);
  }
  const foods = await Food.find({ _id: { $in: [...quantities.keys()] } }).lean();
  if (foods.length !== quantities.size) throw new Error('A dish in your cart is no longer on the menu');
  return foods.map((food) => ({ ...food, _id: String(food._id), quantity: quantities.get(String(food._id)) }));
};

const createCheckout = async (order, price) => {
  const stripe = getStripe();
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const line = (name, unit_amount, quantity) => ({
    price_data: { currency: 'usd', product_data: { name }, unit_amount },
    quantity,
  });

  let discounts;
  if (price.discount > 0) {
    const coupon = await stripe.coupons.create({
      name: price.code, amount_off: price.discount, currency: 'usd', duration: 'once', max_redemptions: 1,
    });
    discounts = [{ coupon: coupon.id }];
  }

  return stripe.checkout.sessions.create({
    line_items: [
      ...order.items.map((item) => line(item.name, toCents(item.price), item.quantity)),
      line('Delivery Charges', DELIVERY_CENTS, 1),
    ],
    ...(discounts && { discounts }),
    mode: 'payment',
    metadata: { orderId: String(order._id) },
    success_url: `${frontendUrl}/verify?success=true&orderId=${order._id}`,
    cancel_url: `${frontendUrl}/verify?success=false&orderId=${order._id}`,
  });
};

// ── Place order (COD default, Stripe optional) ───────────────────
export const placeOrder = async (req, res) => {
  try {
    const { items, amount, address, promoCode, paymentMethod = 'cod' } = req.body;
    const userId = req.userId;

    if (!Array.isArray(items) || !items.length) return res.json({ success: false, message: 'Cart is empty' });
    if (!['cod', 'stripe'].includes(paymentMethod)) return res.json({ success: false, message: 'Unknown payment method' });

    const orderItems = await loadItems(items);
    const price = priceOrder(orderItems, promoCode);

    // Never charge a total the customer has not seen
    if (toCents(amount) !== price.total) {
      return res.json({ success: false, message: 'Prices have changed. Refresh the page to see the new total.' });
    }

    const online = paymentMethod === 'stripe';
    const newOrder = new Order({
      userId, items: orderItems, address, paymentMethod,
      amount: price.total / 100,
      discount: price.discount / 100,
      promoCode: price.code,
      payment: false,
      status: online ? AWAITING_PAYMENT : 'Food Processing',
    });

    if (online) {
      // The order is saved only once Stripe accepts it. The cart is cleared after payment, in verifyOder.
      let session;
      try {
        session = await createCheckout(newOrder, price);
      } catch (stripeErr) {
        console.error('Stripe error:', stripeErr.message);
        return res.json({ success: false, message: 'Online payment is not available right now. Try again or choose cash on delivery.' });
      }
      newOrder.stripeSessionId = session.id;
      await newOrder.save();
      return res.json({ success: true, session_url: session.url, orderId: newOrder._id });
    }

    await newOrder.save();
    await User.findByIdAndUpdate(userId, { cartData: {} });
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    return res.json({
      success: true,
      orderId: newOrder._id,
      session_url: `${frontendUrl}/verify?success=true&orderId=${newOrder._id}`,
    });

  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
};

// ── Verify order ─────────────────────────────────────────────────
export const verifyOder = async (req, res) => {
  try {
    const { orderId, success } = req.body;
    const order = await Order.findOne({ _id: String(orderId), userId: req.userId });
    if (!order) return res.json({ success: false, message: 'Order not found' });

    if (order.payment) return res.json({ success: true, message: 'Paid' });
    if (order.paymentMethod === 'cod') return res.json({ success: true, message: 'Order placed' });
    if (!order.stripeSessionId) return res.json({ success: false, message: 'Not Paid' });

    // Stripe decides whether the order is paid, not the address the customer came back to
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(order.stripeSessionId);

    if (session.payment_status === 'paid') {
      // Only the first check clears the cart, so opening the link again keeps a newer cart
      const updated = await Order.findOneAndUpdate(
        { _id: order._id, payment: false },
        { payment: true, status: 'Food Processing' },
      );
      if (updated) await User.findByIdAndUpdate(order.userId, { cartData: {} });
      return res.json({ success: true, message: 'Paid' });
    }

    if (String(success) === 'false') {
      // Close the Stripe page first, so a deleted order can never be paid
      if (session.status === 'open') await stripe.checkout.sessions.expire(session.id);
      await Order.deleteOne({ _id: order._id, payment: false });
    }
    return res.json({ success: false, message: 'Not Paid' });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ── All orders (admin) ───────────────────────────────────────────
export const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const total = await Order.countDocuments({});
    const orders = await Order.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit);
    return res.json({ success: true, orders, total, totalPages: Math.ceil(total / limit), currentPage: page });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ── User orders with pagination ──────────────────────────────────
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;
    const total = await Order.countDocuments({ userId });
    const orders = await Order.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit);
    return res.json({
      success: true, orders,
      pagination: { page, totalPages: Math.ceil(total / limit), total },
      currentPage: page, totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ── Order history + stats ────────────────────────────────────────
export const getOrderHistory = async (req, res) => {
  try {
    const userId = req.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const status = req.query.status || '';
    const skip = (page - 1) * limit;

    const filter = { userId };
    if (status && status !== 'All') filter.status = status;

    const [orders, total, allOrders] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Order.countDocuments(filter),
      Order.find({ userId }),
    ]);

    const totalSpent = allOrders.filter(o => o.payment).reduce((s, o) => s + o.amount, 0);
    const delivered = allOrders.filter(o => o.status.toLowerCase() === 'delivered').length;
    const pending = allOrders.filter(o => !['delivered', 'cancelled'].includes(o.status.toLowerCase())).length;

    const itemCount = {};
    allOrders.forEach(o => o.items.forEach(i => {
      itemCount[i.name] = (itemCount[i.name] || 0) + (i.quantity || 1);
    }));
    const favoriteItem = Object.entries(itemCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    return res.json({
      success: true, orders,
      pagination: { page, totalPages: Math.ceil(total / limit), total },
      stats: { totalOrders: allOrders.length, totalSpent: +totalSpent.toFixed(2), delivered, pending, favoriteItem },
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ── Update order status (admin) ──────────────────────────────────
export const OrderupdateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (!orderId || !status) return res.json({ success: false, message: 'orderId and status required' });
    const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
    // Cash is collected at the door
    if (order?.paymentMethod === 'cod' && status === 'Delivered' && !order.payment) {
      order.payment = true;
      await order.save();
    }
    return res.json({ success: true, order });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
