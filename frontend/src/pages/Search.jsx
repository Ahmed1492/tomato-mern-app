import { useState, useEffect, useContext } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { menu_list } from "../assets/assets";
import { StoreContext } from "../context/StoreContext";
import Food_Item from "../components/Food_Item";
import SkeletonCard from "../components/SkeletonCard";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import { categoryKey, categoryLabel } from "../utils/category";

const PAGE_SIZE = 8;
const GRID = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";

const SORTS = {
  name: (a, b) => a.name.localeCompare(b.name),
  "price-low": (a, b) => a.price - b.price || SORTS.name(a, b),
  "price-high": (a, b) => b.price - a.price || SORTS.name(a, b),
};

// The top of the slider means "any price", so it only has to cover the usual
// prices. One very expensive dish must not stretch it and make it useless.
const priceBounds = (foods) => {
  if (!foods.length) return [0, 0];
  const prices = foods.map((food) => Number(food.price)).sort((a, b) => a - b);
  return [Math.floor(prices[0]), Math.ceil(prices[Math.floor((prices.length - 1) * 0.95)])];
};

export default function SearchPage() {
  const { data, url, foodLoading } = useContext(StoreContext);
  const [searchParams] = useSearchParams();
  const { key } = useLocation(); // changes on every link click, even to the same address
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(null); // null = any price
  const [sortBy, setSortBy] = useState("name");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Links such as /search?q=Pasta start a fresh search
  useEffect(() => {
    const q = searchParams.get("q");
    if (!q) return;
    setQuery(q);
    setCategory("All");
    setMaxPrice(null);
  }, [searchParams, key]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, category, maxPrice, sortBy]);

  const [lowest, highest] = priceBounds(data);
  const word = query.trim().toLowerCase();

  const dishes = data
    .filter((item) => {
      const text = [item.name, item.description, item.category, categoryLabel(item.category)].join(" ").toLowerCase();
      return (
        text.includes(word) &&
        (category === "All" || categoryKey(item.category) === categoryKey(category)) &&
        (maxPrice === null || item.price <= maxPrice)
      );
    })
    .sort(SORTS[sortBy]);

  const remaining = dishes.length - visible;
  const isFiltered = query !== "" || category !== "All" || maxPrice !== null;

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setMaxPrice(null);
  };

  return (
    <>
      <main className="page-x min-h-screen pt-24 pb-20">
        <section className="bg-coral rounded-[32px] px-5 sm:px-10 lg:px-14 py-10 lg:py-11 flex flex-col items-center gap-7">
          <h1 className="text-center text-white text-[32px] lg:text-5xl font-bold leading-[1.15] tracking-[-0.02em]">
            What would you like to eat?
          </h1>

          <label className="w-full max-w-[720px] min-h-16 pl-6 pr-2 bg-white rounded-full flex items-center gap-3 focus-within:ring-4 focus-within:ring-white/50">
            <Icon name="search" className="w-[22px] h-[22px] text-brand" />
            <input
              type="text"
              aria-label="Search dishes"
              placeholder="Search dishes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-w-0 h-11 bg-transparent text-lg text-gray-800 placeholder:text-gray-500 outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="w-11 h-11 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center cursor-pointer transition-colors duration-100"
              >
                <Icon name="close" className="w-[18px] h-[18px]" />
              </button>
            )}
          </label>

          <div role="group" aria-label="Category" className="w-full sm:w-auto grid grid-cols-3 sm:grid-cols-5 xl:grid-cols-9 gap-x-1 sm:gap-x-7 gap-y-4">
            {menu_list.map((item) => {
              const name = item.menu_name.trim();
              const isActive = category === name;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(isActive ? "All" : name)}
                  className="group flex flex-col items-center gap-2 cursor-pointer"
                >
                  <img
                    src={item.menu_image}
                    alt=""
                    className={`w-14 h-14 sm:w-[84px] sm:h-[84px] rounded-full object-cover ring-3 transition-transform duration-100 group-hover:scale-105 ${
                      isActive ? "ring-[#fde047]" : "ring-white"
                    }`}
                  />
                  <span
                    className={`px-1.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-[15px] font-semibold whitespace-nowrap ${
                      isActive ? "bg-white text-brand-dark" : "bg-brand-dark/90 text-white"
                    }`}
                  >
                    {categoryLabel(name)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 my-8">
          <div className="flex flex-wrap items-center gap-x-4 min-h-11">
            <p role="status" className="text-lg font-semibold text-gray-800">
              {foodLoading ? "Loading dishes" : `${dishes.length} ${dishes.length === 1 ? "dish" : "dishes"}`}
              {!foodLoading && category !== "All" && ` in ${categoryLabel(category)}`}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-11 text-[15px] font-semibold text-brand hover:text-brand-dark underline underline-offset-4 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] text-gray-600">
            {highest > lowest && (
              <label className="flex items-center gap-3">
                <span className="whitespace-nowrap">
                  {maxPrice === null ? (
                    <span className="font-bold text-gray-800">Any price</span>
                  ) : (
                    <>Price up to <span className="font-bold text-gray-800 tabular-nums">${maxPrice}</span></>
                  )}
                </span>
                <input
                  type="range"
                  aria-label="Highest price"
                  aria-valuetext={maxPrice === null ? "Any price" : `$${maxPrice}`}
                  min={lowest}
                  max={highest}
                  value={maxPrice ?? highest}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setMaxPrice(value >= highest ? null : value);
                  }}
                  className="w-[150px] h-8 accent-brand cursor-pointer"
                />
              </label>
            )}

            <label className="flex items-center gap-2.5 whitespace-nowrap">
              Sort by
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="min-h-[46px] px-3.5 rounded-full border border-gray-300 bg-white font-semibold text-gray-800 cursor-pointer"
              >
                <option value="name">Name A to Z</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>

        {foodLoading ? (
          <div className={GRID}>
            {Array.from({ length: PAGE_SIZE }, (_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : dishes.length === 0 ? (
          <div className="bg-[#fff5f5] rounded-[28px] px-6 py-14 flex flex-col items-center gap-3.5 text-center">
            <span className="w-18 h-18 rounded-full bg-white text-brand flex items-center justify-center">
              <Icon name="search" className="w-8 h-8" />
            </span>
            <h2 className="text-[26px] font-bold text-gray-800">No dishes found</h2>
            <p className="text-[17px] text-gray-600">Try another word, or clear the filters to see the full menu.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-primary mt-1.5 min-h-[52px] px-7 rounded-full text-white font-semibold cursor-pointer"
            >
              Show all dishes
            </button>
          </div>
        ) : (
          <>
            <div className={GRID}>
              {dishes.slice(0, visible).map((item) => <Food_Item key={item._id} item={item} url={url} />)}
            </div>
            {remaining > 0 && (
              <div className="flex justify-center mt-8">
                <button
                  type="button"
                  onClick={() => setVisible(visible + PAGE_SIZE)}
                  className="min-h-[54px] px-8 rounded-full border-2 border-brand bg-white text-brand hover:bg-brand-soft font-semibold cursor-pointer transition-colors duration-100"
                >
                  Show {Math.min(remaining, PAGE_SIZE)} more
                </button>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
