import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import OrdersTable from "../components/OrdersTable";
import { STATUSES, customerName } from "../utils/orders";

const PAGE_SIZE = 10;

const Orders = ({ orders, loading, failed, updating, refresh, updateStatus }) => {
  const [params, setParams] = useSearchParams(); // Home links to /orders?status=...
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const filter = params.get("status") || "";

  const term = search.trim().toLowerCase().replace(/^#/, "");
  const shown = orders.filter(
    (o) => (!filter || o.status === filter) && (o._id.toLowerCase().includes(term) || customerName(o).toLowerCase().includes(term)),
  );
  const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const pickFilter = (name) => {
    setParams(name ? { status: name } : {}, { replace: true });
    setPage(1);
  };

  const message =
    failed && !loading ? "Could not load the orders. Check that the backend is running, then refresh."
    : loading && !orders.length ? "Loading orders"
    : !orders.length ? "No orders yet."
    : !rows.length ? "No orders match."
    : "";

  return (
    <div className="flex flex-col gap-5.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="page-title">Orders</h1>
        <button type="button" className="btn-soft" onClick={refresh} disabled={loading}><Icon name="refresh" /> {loading ? "Loading" : "Refresh"}</button>
      </div>

      <section aria-label="Order list" className="card px-5 pt-6 pb-4 sm:px-6.5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Order status" className="flex flex-wrap gap-2">
            {[{ name: "", label: "All" }, ...STATUSES].map(({ name, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={filter === name}
                onClick={() => pickFilter(name)}
                className={`min-h-11 rounded-full px-4.5 font-semibold transition-colors duration-100 ${
                  filter === name ? "bg-brand text-white" : "bg-page text-[#4b5160] hover:bg-brand-soft"
                }`}
              >
                {label} {name ? orders.filter((o) => o.status === name).length : orders.length}
              </button>
            ))}
          </div>
          <input
            id="order-search"
            type="search"
            aria-label="Search orders"
            placeholder="Order number or customer"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="field sm:max-w-72"
          />
        </div>

        {message ? (
          <p role="status" className="py-12 text-center text-lg font-medium text-muted">{message}</p>
        ) : (
          <OrdersTable orders={rows} onStatus={updateStatus} updating={updating} />
        )}

        {!message && pages > 1 && (
          <nav aria-label="Order pages" className="flex items-center justify-center gap-4 border-t border-line pt-4">
            <button type="button" className="btn-soft" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
            <span className="font-medium">Page {current} of {pages}</span>
            <button type="button" className="btn-soft" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
          </nav>
        )}
      </section>
    </div>
  );
};

export default Orders;
