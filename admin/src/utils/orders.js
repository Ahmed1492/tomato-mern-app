// Shared helpers for showing orders
export const STATUSES = [
  { name: "Food Processing", label: "Processing", chip: "bg-[#fff0d1] text-[#7a4a00]" },
  { name: "Out for Delivery", label: "On the road", chip: "bg-[#ffe4e4] text-brand-dark" },
  { name: "Delivered", label: "Delivered", chip: "bg-[#e2f4e6] text-[#1d6233]" },
];
const OTHER = { chip: "bg-[#ececef] text-[#40444f]" };

export const statusOf = (order) => STATUSES.find((s) => s.name === order.status) || { ...OTHER, name: order.status, label: order.status };
export const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const orderNumber = (order) => `#${order._id.slice(-8).toUpperCase()}`;
export const customerName = ({ address }) => [address?.firstName, address?.lastName].filter(Boolean).join(" ") || "No name";
export const dishList = (order) => order.items.map((i) => `${i.quantity} ${i.name}`).join(", ");

export const isToday = (date) => new Date(date).toDateString() === new Date().toDateString();

// "12:42" for today, "24 Dec, 12:42" for older orders
export const placedAt = (date) => {
  if (!date) return "";
  const time = { hour: "2-digit", minute: "2-digit" };
  return new Date(date).toLocaleString("en-GB", isToday(date) ? time : { day: "numeric", month: "short", ...time });
};
