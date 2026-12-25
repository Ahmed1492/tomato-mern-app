import { NavLink } from "react-router-dom";
import Icon from "./Icon";

const LINKS = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/orders", label: "Orders", icon: "bag" },
  { to: "/list", label: "Menu", icon: "menu" },
  { to: "/add", label: "Add a dish", icon: "plus" },
];

const Sidebar = ({ waiting }) => (
  <aside className="bg-white px-4 py-4 lg:w-60 lg:shrink-0 lg:px-4.5 lg:py-7">
    <div className="lg:sticky lg:top-7">
      <p className="px-4 pb-3 text-2xl font-bold text-brand lg:pb-6">Food Flow</p>
      <nav aria-label="Main" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
        {LINKS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 min-h-12 px-4 rounded-2xl transition-colors duration-100 ${
                isActive ? "bg-brand-soft text-brand-dark font-semibold" : "text-[#4b5160] font-medium hover:bg-page"
              }`
            }
          >
            <Icon name={icon} />
            {label}
            {to === "/orders" && waiting > 0 && (
              <span className="ml-auto min-w-6.5 rounded-full bg-brand px-2 py-0.5 text-center text-sm font-semibold text-white">
                {waiting}<span className="sr-only"> waiting</span>
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  </aside>
);

export default Sidebar;
