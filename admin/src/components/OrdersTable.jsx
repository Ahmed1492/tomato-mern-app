import DishPhoto from "./DishPhoto";
import { STATUSES, customerName, dishList, money, orderNumber, placedAt, statusOf } from "../utils/orders";

const initials = (order) => customerName(order).split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

// With onStatus the table shows delivery details and lets the status be changed
const OrdersTable = ({ orders, onStatus, updating }) => (
  <table className="table">
    <thead>
      <tr>
        <th scope="col">Customer</th>
        <th scope="col">Dishes</th>
        <th scope="col">Placed</th>
        {onStatus && <th scope="col">Payment</th>}
        <th scope="col" className="num">Total</th>
        <th scope="col" className="num w-44">Status</th>
      </tr>
    </thead>
    <tbody>
      {orders.map((o) => {
        const status = statusOf(o);
        const { street, city, phone } = o.address || {};
        return (
          <tr key={o._id}>
            <th scope="row">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm text-brand-dark">{initials(o)}</span>
                <div>
                  {customerName(o)}
                  <div className="text-sm font-normal text-muted">{orderNumber(o)}</div>
                  {onStatus && <div className="text-sm font-normal text-muted">{[street, city].filter(Boolean).join(", ")}</div>}
                  {onStatus && phone && <div className="text-sm font-normal text-muted">{phone}</div>}
                </div>
              </div>
            </th>
            <td>
              <div className="flex items-center gap-3">
                <div className="flex shrink-0">
                  {o.items.slice(0, 2).map((item, i) => (
                    <DishPhoto key={item._id || i} src={item.image} className={`h-11 w-11 rounded-[14px] border-2 border-white ${i ? "-ml-3.5" : ""}`} />
                  ))}
                </div>
                <span>{dishList(o)}</span>
              </div>
            </td>
            <td data-label="Placed" className="whitespace-nowrap">{placedAt(o.createdAt)}</td>
            {onStatus && <td data-label="Payment">{o.payment ? "Paid" : "Unpaid"}</td>}
            <td data-label="Total" className="num font-semibold">{money(o.amount)}</td>
            <td data-label="Status" className="num">
              {onStatus ? (
                <select
                  aria-label={`Status of order ${orderNumber(o)}`}
                  value={o.status}
                  disabled={updating === o._id}
                  onChange={(e) => onStatus(o._id, e.target.value)}
                  className={`min-h-11 w-40 rounded-full px-3.5 text-sm font-semibold ${status.chip}`}
                >
                  {!STATUSES.includes(status) && <option value={o.status}>{o.status}</option>}
                  {STATUSES.map((s) => <option key={s.name} value={s.name} className="bg-white text-ink">{s.label}</option>)}
                </select>
              ) : (
                <span className={`chip ${status.chip}`}>{status.label}</span>
              )}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

export default OrdersTable;
