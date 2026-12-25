import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: { type: Array, required: true },
  amount: { type: Number, required: true },
  address: { type: Object, required: true },
  status: { type: String, default: 'Food Processing' },
  payment: { type: Boolean, default: false },
  paymentMethod: { type: String, enum: ['cod', 'stripe'] }, // missing on older orders
  stripeSessionId: { type: String },
  promoCode: { type: String },
  discount: { type: Number, default: 0 },
}, { timestamps: true });

const Order = mongoose.models.order || mongoose.model('order', orderSchema);
export default Order;