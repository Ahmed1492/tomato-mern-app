import { useState } from "react";
import { isToday, money } from "../utils/orders";

const RANGES = [{ id: "today", label: "Today" }, { id: "week", label: "7 days" }];
const W = 600;
const H = 180;

const hour = (h) => `${String(h).padStart(2, "0")}:00`;
const short = (n) => (n >= 1000 ? `$${(n / 1000).toFixed(1).replace(".0", "")}k` : `$${Math.round(n)}`);

// Today in blocks of 1 to 4 hours, from the first order until now, so at most 8 points show
const todayBlocks = (orders) => {
  const hours = orders.map((o) => new Date(o.createdAt).getHours());
  const end = Math.max(new Date().getHours(), ...hours) + 1;
  const start = Math.max(0, Math.min(end - 4, ...hours));
  const size = [1, 2, 3, 4].find((s) => (end - start) / s <= 8);
  return Array.from({ length: Math.ceil((end - start) / size) }, (_, i) => {
    const from = start + i * size;
    const to = Math.min(from + size, 24);
    return { label: hour(from), title: `${hour(from)} to ${hour(to)}`, orders: orders.filter((_, k) => hours[k] >= from && hours[k] < to) };
  });
};

const weekBlocks = (orders) =>
  Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + i);
    return {
      label: day.toLocaleDateString("en-GB", { weekday: "short" }),
      title: day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" }),
      orders: orders.filter((o) => new Date(o.createdAt).toDateString() === day.toDateString()),
    };
  });

// A smooth line that never rises above or dips below the real values
const curve = (points) => {
  const slopes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]));
  const tangents = points.map((_, i) => {
    const [a, b] = [slopes[i - 1], slopes[i]];
    return a === undefined || b === undefined || a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return points.slice(1).reduce((path, [x, y], i) => {
    const [px, py] = points[i];
    const third = (x - px) / 3;
    return `${path} C${px + third} ${py + tangents[i] * third} ${x - third} ${y - tangents[i + 1] * third} ${x} ${y}`;
  }, `M${points[0].join(" ")}`);
};

const SalesChart = ({ orders }) => {
  const [range, setRange] = useState("today");
  const [active, setActive] = useState(null);

  const blocks = (range === "today" ? todayBlocks(orders.filter((o) => isToday(o.createdAt))) : weekBlocks(orders))
    .map((b) => ({ ...b, count: b.orders.length, sales: b.orders.reduce((sum, o) => sum + (o.amount || 0), 0) }));
  const total = blocks.reduce((sum, b) => sum + b.sales, 0);
  const count = blocks.reduce((sum, b) => sum + b.count, 0);

  const top = Math.max(...blocks.map((b) => b.sales)) || 1;
  const x = (i) => ((i + 0.5) / blocks.length) * W;
  const y = (sales) => H - 3 - (sales / top) * (H - 16);
  const line = `M0 ${y(blocks[0].sales)} L${curve(blocks.map((b, i) => [x(i), y(b.sales)])).slice(1)} L${W} ${y(blocks.at(-1).sales)}`;
  const hover = blocks[active];

  return (
    <section aria-labelledby="sales-title" className="card flex flex-col px-5 pt-6 pb-5 sm:px-6.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="sales-title" className="text-muted">Sales</h2>
          <p className="text-[40px] leading-tight font-bold tracking-[-.02em]">{money(total)}</p>
          <p className="text-sm text-muted">
            {count} {count === 1 ? "order" : "orders"}{count > 0 && `, ${money(total / count)} on average`}
          </p>
        </div>
        <div role="group" aria-label="Period" className="flex rounded-full bg-page p-1">
          {RANGES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={range === id}
              onClick={() => { setRange(id); setActive(null); }}
              className={`min-h-11 rounded-full px-4.5 font-semibold transition-colors duration-100 ${range === id ? "bg-brand text-white" : "text-[#4b5160] hover:text-brand-dark"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {count === 0 ? (
        <p className="flex min-h-50 flex-1 items-center justify-center text-center text-muted">
          {range === "today" ? "No sales yet today. Try 7 days." : "No sales in the last 7 days."}
        </p>
      ) : (
        <div className="relative mt-4" onPointerLeave={() => setActive(null)}>
          <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-45 w-full rounded-b-2xl">
            <defs>
              <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d43f3f" stopOpacity=".26" />
                <stop offset="1" stopColor="#d43f3f" stopOpacity=".05" />
              </linearGradient>
            </defs>
            <path d={`${line} V${H} H0 Z`} fill="url(#sales-fill)" />
            <path d={line} fill="none" stroke="#d43f3f" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>

          {hover && (
            <div aria-hidden="true" className="pointer-events-none absolute top-0 h-45" style={{ left: `${((active + 0.5) / blocks.length) * 100}%` }}>
              <span className="absolute inset-y-0 -left-px w-0.5 bg-brand/30" />
              <span className="absolute h-3.5 w-3.5 -translate-1/2 rounded-full border-2 border-white bg-brand" style={{ top: y(hover.sales) }} />
              <div
                className={`absolute top-0 rounded-2xl bg-ink px-3.5 py-2 text-sm whitespace-nowrap text-white shadow-card ${active < blocks.length / 2 ? "left-3" : "right-3"}`}
              >
                <span className="block text-base font-semibold">{money(hover.sales)}</span>
                {hover.title}, {hover.count} {hover.count === 1 ? "order" : "orders"}
              </div>
            </div>
          )}

          {/* Each column shows its value and is the hover area for its point */}
          <ul className="-mt-45 flex">
            {blocks.map((b, i) => (
              <li key={b.label} onPointerEnter={() => setActive(i)} onPointerDown={() => setActive(i)} className="min-w-0 flex-1 pt-47.5 text-center">
                <span className="block text-sm font-semibold sm:text-[15px]">{short(b.sales)}</span>
                <span className="block text-[13px] text-muted">{b.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};

export default SalesChart;
