import { useContext } from "react";
import { menu_list } from "../assets/assets";
import { StoreContext } from "../context/StoreContext";
import { categoryKey, categoryLabel } from "../utils/category";

const ExploreMenu = ({ category, setCategory }) => {
  const { data } = useContext(StoreContext);

  return (
    <section id="explore-menu">
      <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-4 mb-10">
        <h2 className="text-4xl lg:text-[52px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-800">
          Explore our <span className="gradient-text">menu</span>
        </h2>
        <p className="text-lg text-gray-600">Pick a category and the dishes below update to match.</p>
      </div>

      {/* Negative margins leave room for the card shadows inside the scroll area */}
      <div className="flex xl:grid xl:grid-cols-8 gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4 -my-6 py-6">
        {menu_list.map((item) => {
          const name = item.menu_name.trim();
          const isActive = category === name;
          const count = data.filter((food) => categoryKey(food.category) === categoryKey(name)).length;

          return (
            <button
              key={name}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(isActive ? "All" : name)}
              className={`w-36 xl:w-auto shrink-0 flex flex-col items-center px-2 py-5 rounded-3xl cursor-pointer transition-all duration-100 hover:-translate-y-1 ${
                isActive ? "bg-brand-btn text-white shadow-brand" : "bg-white text-gray-800 shadow-card"
              }`}
            >
              <img src={item.menu_image} alt="" className="w-24 h-24 rounded-full object-cover" />
              <span className="mt-3.5 text-base font-semibold">{categoryLabel(name)}</span>
              <span className={`text-sm ${isActive ? "text-white" : "text-gray-600"}`}>
                {count} {count === 1 ? "dish" : "dishes"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ExploreMenu;
