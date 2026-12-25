import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../context/StoreContext";
import { OrderSkeleton } from "../components/OrderSkeleton";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import { DELIVERY_FEE } from "../utils/pricing";

const STEPS = ["Food Processing", "Out for Delivery", "Delivered"];
const FILTERS = ["All", ...STEPS, "Cancelled"];
const LIST_SIZE = 6;

const STATUS_COLORS = {
  "Food Processing": { pill: "bg-amber-100 text-amber-800", text: "text-amber-800" },
  "Out for Delivery": { pill: "bg-brand-soft text-brand-dark", text: "text-brand-dark" },
  Delivered: { pill: "bg-green-100 text-green-800", text: "text-green-800" },
  Cancelled: { pill: "bg-gray-100 text-gray-700", text: "text-gray-700" },
};

const statusOf = (order) =>
  FILTERS.find((name) => name.toLowerCase() === order.status?.toLowerCase()) || order.status || STEPS[0];
const colorsOf = (order) => STATUS_COLORS[statusOf(order)] || STATUS_COLORS.Cancelled;
const orderNumber = (order) => `#${order._id.slice(-8).toUpperCase()}`;
const formatDate = (value, options) => (value ? new Date(value).toLocaleString("en-GB", options) : "");
const DAY = { day: "numeric", month: "short", year: "numeric" };
const DAY_TIME = { ...DAY, hour: "numeric", minute: "2-digit", hour12: true };

const DishImage = ({ src, className }) => {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img src={src} alt="" onError={() => setFailed(true)} className={`${className} object-cover shrink-0`} />
  ) : (
    <span className={`${className} shrink-0 bg-brand-soft text-brand flex items-center justify-center`}><Icon name="bag" /></span>
  );
};

const Message = ({ title, text, children }) => (
  <div className="bg-[#fff5f5] rounded-[28px] px-6 py-14 flex flex-col items-center gap-3.5 text-center">
    <span className="w-18 h-18 rounded-full bg-white text-brand flex items-center justify-center">
      <Icon name="bag" className="w-8 h-8" />
    </span>
    <h2 className="text-[26px] font-bold text-gray-800">{title}</h2>
    <p className="text-[17px] text-gray-600">{text}</p>
    {children}
  </div>
);

const primaryButton =
  "btn-primary mt-1.5 min-h-[52px] px-7 rounded-full text-white font-semibold flex items-center justify-center cursor-pointer";

const OrderDetails = ({ order, onReorder, reordering }) => {
  const step = STEPS.indexOf(statusOf(order));
  const { address = {} } = order;
  const itemsTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section aria-label={`Order ${orderNumber(order)}`} className="bg-white rounded-[28px] shadow-card p-5 sm:p-8 lg:p-9 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Order {orderNumber(order)}</h2>
          <p className="text-[15px] text-gray-600">{formatDate(order.createdAt, DAY_TIME)}</p>
        </div>
        <span className={`px-3.5 py-1.5 rounded-full text-sm font-semibold ${colorsOf(order).pill}`}>{statusOf(order)}</span>
      </div>

      {step >= 0 && (
        <ol className="grid grid-cols-3 gap-3 sm:gap-5">
          {STEPS.map((name, i) => (
            <li
              key={name}
              aria-current={i === step ? "step" : undefined}
              className={`flex flex-col gap-2.5 text-[13px] sm:text-[15px] ${i === step ? "font-bold" : "font-medium"} ${i <= step ? "text-gray-800" : "text-gray-600"}`}
            >
              <span className={`h-1.5 rounded-full ${i <= step ? "bg-brand" : "bg-gray-200"}`} />
              {name}
            </li>
          ))}
        </ol>
      )}

      <div className="flex flex-col gap-3">
        {order.items.map((item, i) => (
          <div key={item._id || i} className="flex items-center gap-3.5">
            <DishImage src={item.image} className="w-14 h-14 rounded-[14px]" />
            <p className="flex-1 min-w-0 font-semibold text-gray-800">
              {item.name} <span className="font-normal text-gray-600">x{item.quantity}</span>
            </p>
            <span className="text-[17px] font-extrabold text-gray-800 tabular-nums">${item.price * item.quantity}</span>
          </div>
        ))}
        <div className="border-t border-gray-200 pt-3 flex flex-col gap-1.5">
          {order.discount > 0 && (
            <p className="flex justify-between text-green-700"><span>Discount ({order.promoCode})</span><span>-${order.discount.toFixed(2)}</span></p>
          )}
          {Math.abs(itemsTotal + DELIVERY_FEE - (order.discount || 0) - order.amount) < 0.005 && (
            <p className="flex justify-between text-gray-600"><span>Delivery</span><span>${DELIVERY_FEE}</span></p>
          )}
          <p className="flex items-center justify-between font-bold text-gray-800">
            <span>Total</span>
            <span className="text-[22px] font-extrabold text-brand tabular-nums">${order.amount}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="text-gray-600 leading-relaxed">
          <h3 className="text-[17px] font-bold text-gray-800 mb-1">Delivery address</h3>
          <p>{address.firstName} {address.lastName}</p>
          <p>{address.street}</p>
          <p>{[address.city, address.state, address.zipCode].filter(Boolean).join(", ")}</p>
          <p>{address.phone}</p>
        </div>
        <button
          type="button"
          disabled={reordering}
          onClick={() => onReorder(order)}
          className="btn-primary min-h-[46px] px-5 rounded-full text-white text-[15px] font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-70"
        >
          <Icon name="bag" className="w-[17px] h-[17px]" />
          {reordering ? "Adding" : "Order again"}
        </button>
      </div>
    </section>
  );
};

const MyOrders = ({ setIsLogin }) => {
  const { url, token, data, addToCart } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [visible, setVisible] = useState(LIST_SIZE);
  const [reordering, setReordering] = useState(false);
  const detailsRef = useRef(null);

  // The saved token reaches the store just after the first render
  const signedIn = Boolean(token || localStorage.getItem("food_flow_token"));

  const getOrders = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      // The API sends orders in pages, so collect them all
      const all = [];
      let page = 1;
      let totalPages = 1;
      do {
        const res = await axios.get(`${url}/api/order/user-orders`, { headers: { token }, params: { page, limit: 50 } });
        if (!res.data.success) throw new Error(res.data.message);
        all.push(...res.data.orders);
        totalPages = res.data.totalPages;
        page += 1;
      } while (page <= totalPages);
      setOrders(all);
    } catch (error) {
      console.log(error);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [url, token]);

  useEffect(() => {
    if (token) getOrders();
  }, [token, getOrders]);

  const shown = orders.filter((order) => filter === "All" || statusOf(order) === filter);
  const selected = shown.find((order) => order._id === selectedId) || shown[0];

  const pickOrder = (id) => {
    setSelectedId(id);
    // On small screens the details are below the list
    if (window.innerWidth < 1024) {
      setTimeout(() => detailsRef.current?.scrollIntoView({ block: "start" }), 0);
    }
  };

  const reorder = async (order) => {
    const available = order.items.filter((item) => data.some((food) => food._id === item._id));
    if (!available.length) { toast.info("These dishes are no longer on the menu"); return; }
    setReordering(true);
    // The API adds one at a time, so wait for each call to keep the count right
    for (const item of available) {
      for (let i = 0; i < item.quantity; i++) await addToCart(item._id);
    }
    setReordering(false);
    toast.success(
      available.length === order.items.length
        ? "Order added to your basket"
        : "Added to your basket. Some dishes are no longer on the menu."
    );
  };

  const renderContent = () => {
    if (!signedIn) {
      return (
        <Message title="Sign in to see your orders" text="Your orders and their progress will show here.">
          <button type="button" onClick={() => setIsLogin(true)} className={primaryButton}>Sign in</button>
        </Message>
      );
    }
    if (loading) {
      return <div className="flex flex-col gap-4" aria-label="Loading orders">{[0, 1, 2].map((i) => <OrderSkeleton key={i} />)}</div>;
    }
    if (failed) {
      return (
        <Message title="We could not load your orders" text="Check your connection, then try again. If it keeps happening, sign out and sign in again.">
          <button type="button" onClick={getOrders} className={primaryButton}>Try again</button>
        </Message>
      );
    }
    if (!orders.length) {
      return (
        <Message title="No orders yet" text="When you place an order, you can follow it here.">
          <Link to="/search" className={primaryButton}>See the menu</Link>
        </Message>
      );
    }
    return (
      <>
        <div className="flex flex-wrap items-center gap-2.5 mb-7">
          <div role="group" aria-label="Order status" className="flex flex-wrap gap-2.5">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => { setFilter(name); setVisible(LIST_SIZE); }}
                className={`min-h-[46px] px-5 rounded-full border text-[15px] font-semibold cursor-pointer transition-colors duration-100 ${
                  filter === name ? "bg-brand border-brand text-white" : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={getOrders}
            className="sm:ml-auto min-h-[46px] px-4 rounded-full text-[15px] font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-2 cursor-pointer transition-colors duration-100"
          >
            <Icon name="refresh" className="w-[18px] h-[18px]" /> Refresh
          </button>
        </div>

        {!selected ? (
          <Message title="No orders here" text={`You have no orders with the status "${filter}".`}>
            <button type="button" onClick={() => setFilter("All")} className={primaryButton}>Show all orders</button>
          </Message>
        ) : (
          <div className="grid lg:grid-cols-[minmax(300px,1fr)_1.6fr] gap-7 items-start">
            <div className="flex flex-col gap-3">
              {shown.slice(0, visible).map((order) => {
                const isSelected = order._id === selected._id;
                return (
                  <button
                    key={order._id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => pickOrder(order._id)}
                    className={`p-3.5 rounded-[22px] border-2 shadow-[0_4px_14px_rgba(17,24,39,.07)] flex items-center gap-3.5 text-left cursor-pointer transition-colors duration-100 ${
                      isSelected ? "border-brand bg-[#fff5f5]" : "border-transparent bg-white hover:bg-gray-50"
                    }`}
                  >
                    <DishImage src={order.items[0]?.image} className="w-16 h-16 rounded-[14px]" />
                    <span className="flex-1 min-w-0 flex flex-col">
                      <span className="font-bold text-gray-800">{orderNumber(order)}</span>
                      <span className="text-[15px] text-gray-600">{formatDate(order.createdAt, DAY)}</span>
                      <span className={`text-sm font-semibold ${colorsOf(order).text}`}>{statusOf(order)}</span>
                    </span>
                    <span className="text-[19px] font-extrabold text-brand tabular-nums">${order.amount}</span>
                  </button>
                );
              })}
              {shown.length > visible && (
                <button
                  type="button"
                  onClick={() => setVisible(visible + LIST_SIZE)}
                  className="min-h-[50px] rounded-full border-2 border-brand text-brand hover:bg-brand-soft font-semibold cursor-pointer transition-colors duration-100"
                >
                  Show {Math.min(shown.length - visible, LIST_SIZE)} more
                </button>
              )}
            </div>
            <div ref={detailsRef} className="lg:sticky lg:top-24 scroll-mt-4">
              <OrderDetails key={selected._id} order={selected} onReorder={reorder} reordering={reordering} />
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <main className="page-x min-h-[70vh] pt-28 pb-20">
        <h1 className="text-[40px] lg:text-[52px] font-bold leading-[1.12] tracking-[-0.02em] text-gray-800 mb-7">
          My <span className="gradient-text">orders</span>
        </h1>
        {renderContent()}
      </main>
      <Footer />
    </>
  );
};

export default MyOrders;
