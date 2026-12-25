import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import Icon from "./Icon";

const LINKS = [
  { to: "/profile", label: "Profile", icon: "user" },
  { to: "/my-orders", label: "My orders", icon: "box" },
  { to: "/profile?tab=favorites", label: "Saved dishes", icon: "heart" },
  { to: "/cart", label: "Basket", icon: "bag" },
];

const row =
  "w-full flex items-center gap-3.5 min-h-[54px] px-3.5 rounded-[18px] font-medium text-left cursor-pointer transition-colors";

const AccountMenu = ({ user, cartCount, onLogout }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);

  // Close on a click outside the menu or on Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Account menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="block rounded-full cursor-pointer"
      >
        <Avatar
          src={user?.image}
          name={user?.name}
          size="sm"
          className={`ring-2 hover:ring-brand transition-shadow ${open ? "ring-brand" : "ring-transparent"}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-[360px] max-w-[84vw] p-3 bg-white text-gray-800 rounded-[28px] shadow-2xl popupIn">
          <div className="flex items-center gap-3.5 px-3.5 pt-3 pb-3.5">
            <Avatar src={user?.image} name={user?.name} size="md" className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-lg font-semibold leading-snug truncate">{user?.name || "User"}</p>
              <p className="text-sm text-gray-600 truncate" title={user?.email}>{user?.email}</p>
            </div>
          </div>

          <nav aria-label="Account" className="py-2 border-y border-gray-100">
            {LINKS.map(({ to, label, icon }) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} className={`${row} hover:bg-gray-100`}>
                <Icon name={icon} className="w-[22px] h-[22px] text-gray-600" />
                <span className="flex-1">{label}</span>
                {to === "/cart" && cartCount > 0 && (
                  <span className="min-w-[26px] px-2 py-0.5 rounded-full bg-brand text-white text-sm font-semibold text-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
            className={`${row} mt-2 text-brand-dark hover:bg-brand-soft`}
          >
            <Icon name="logout" className="w-[22px] h-[22px]" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountMenu;
