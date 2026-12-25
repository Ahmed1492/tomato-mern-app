import { Link } from "react-router-dom";
import DishPhoto from "../components/DishPhoto";
import Icon from "../components/Icon";
import OrdersTable from "../components/OrdersTable";
import SalesChart from "../components/SalesChart";
import { placedAt } from "../utils/orders";

const Fact = ({ icon, label, value, note }) => (
  <div className="card flex items-center gap-4 px-5.5 py-5">
    <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-[18px] bg-brand-soft text-brand"><Icon name={icon} className="w-6 h-6" /></span>
    <div className="min-w-0">
      <p className="text-muted">{label}</p>
      <p className="text-2xl leading-tight font-bold">{value}</p>
      <p className="text-sm text-muted">{note}</p>
    </div>
  </div>
);

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const bestSellers = (orders) => {
  const dishes = {};
  orders.forEach((o) => o.items.forEach(({ name, image, quantity }) => {
    dishes[name] ??= { name, image, sold: 0 };
    dishes[name].sold += quantity || 1;
  }));
  return Object.values(dishes).sort((a, b) => b.sold - a.sold);
};

const Home = ({ orders, loading, failed, refresh }) => {
  if (!orders.length && (loading || failed)) {
    return (
      <div role="status" className="card px-7 py-12 text-center">
        <h1 className="text-xl font-semibold">{failed && !loading ? "Could not load your orders" : "Loading your orders"}</h1>
        {failed && !loading && (
          <>
            <p className="mt-1 mb-5 text-muted">Check that the backend is running, then try again.</p>
            <button type="button" className="btn" onClick={refresh}>Try again</button>
          </>
        )}
      </div>
    );
  }

  // Orders arrive newest first
  const active = orders.filter((o) => o.status !== "Cancelled");
  const waiting = orders.filter((o) => o.status === "Food Processing");
  const riding = orders.filter((o) => o.status === "Out for Delivery");
  const best = bestSellers(active);
  const [first, second, third] = best;

  return (
    <div className="flex flex-col gap-5.5">
      <section className="flex min-h-58 flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[32px] bg-linear-120 from-[#cf3b3b] via-brand to-[#dc4a4d] px-6 py-9 text-white sm:px-11">
        <div className="flex flex-col items-start gap-2.5">
          <h1 className="text-[32px] leading-[1.12] font-bold tracking-[-.02em] sm:text-[40px]">
            {waiting.length ? <>{plural(waiting.length, "order")} waiting<br />for the kitchen</> : <>The kitchen<br />is all caught up</>}
          </h1>
          <p className="text-[17px]">
            {waiting.length ? `The oldest came in at ${placedAt(waiting.at(-1).createdAt)}.` : "New orders will show here."}
          </p>
          <Link to={waiting.length ? "/orders?status=Food+Processing" : "/orders"} className="mt-2 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 text-base font-semibold text-brand-dark hover:bg-brand-soft">
            {waiting.length ? "Start cooking" : "See all orders"} <Icon name="arrow" className="w-4.5 h-4.5" />
          </Link>
        </div>
        {third && (
          <div aria-hidden="true" className="hidden h-40 items-center xl:flex">
            <DishPhoto src={second.image} className="h-37.5 w-37.5 rounded-full border-6 border-white" />
            <DishPhoto src={first.image} className="relative -mx-6.5 h-57.5 w-57.5 rounded-full border-8 border-white" />
            <DishPhoto src={third.image} className="h-37.5 w-37.5 rounded-full border-6 border-white" />
          </div>
        )}
      </section>

      <div className="grid gap-4.5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <SalesChart orders={active} />
        <section aria-label="Summary" className="grid gap-4.5 md:grid-cols-2 xl:grid-cols-1">
          <Fact icon="bike" label="On the road" value={plural(riding.length, "order")} note={riding.length ? `Oldest is from ${placedAt(riding.at(-1).createdAt)}` : "Nothing out right now"} />
          <Fact icon="menu" label="Best seller" value={first?.name || "None yet"} note={first ? `${first.sold} sold in total` : "Shows after your first order"} />
        </section>
      </div>

      <section aria-label="Latest orders" className="card px-5 pt-6 pb-3 sm:px-6.5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[22px] font-semibold">Latest orders</h2>
          <Link to="/orders" className="flex min-h-11 items-center gap-2 font-semibold text-brand-dark hover:underline">See all <Icon name="arrow" className="w-4.5 h-4.5" /></Link>
        </div>
        {orders.length ? <OrdersTable orders={orders.slice(0, 6)} /> : <p className="pb-5 text-muted">No orders yet.</p>}
      </section>
    </div>
  );
};

export default Home;
