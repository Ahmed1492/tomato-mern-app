const PATHS = {
  home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  bag: "M5 8h14l1 13H4L5 8zM9 8V6a3 3 0 016 0v2",
  menu: "M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 1-3 4-3 7h3m0-7v18",
  plus: "M12 5v14M5 12h14",
  arrow: "M5 12h14M13 6l6 6-6 6",
  bike: "M6 13a4 4 0 100 8 4 4 0 000-8zM18 13a4 4 0 100 8 4 4 0 000-8zM6 17l4-8h6l2 8M9 11l4 6M14 5h3",
  refresh: "M20 11a8 8 0 10-2 6M20 5v6h-6",
  photo: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15 9h.01",
};

const Icon = ({ name, className = "w-5 h-5" }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
    <path d={PATHS[name]} />
  </svg>
);

export default Icon;
