import React, { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import ProductPopup from "./ProductPopup";
import { toast } from "react-toastify";
import Icon from "./Icon";
import { categoryLabel } from "../utils/category";

const Food_Item = ({ item, url }) => {
  const { cartItems, addToCart, removeFromCart, isFavorite, addToFavorites, removeFromFavorites, token } = useContext(StoreContext);
  const [showPopup, setShowPopup] = useState(false);

  const fav = isFavorite(item._id);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    if (!token) { toast.info("Please sign in to save favorites"); return; }
    if (fav) {
      removeFromFavorites(item._id);
      toast.success("Removed from favorites");
    } else {
      addToFavorites(item._id);
      toast.success("Added to favorites");
    }
  };

  return (
    <>
      <div
        className="bg-white rounded-3xl shadow-card overflow-hidden hover:shadow-xl transition-all duration-100 hover:-translate-y-1 cursor-pointer group"
        onClick={() => setShowPopup(true)}
      >
        <div className="relative overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-[210px] object-cover group-hover:scale-105 transition-transform duration-200"
          />

          <span className="absolute top-3.5 left-3.5 bg-white text-gray-800 text-[13px] font-semibold px-3 py-1 rounded-full">
            {categoryLabel(item.category)}
          </span>

          <button
            type="button"
            aria-label={fav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
            aria-pressed={fav}
            onClick={toggleFavorite}
            className={`absolute top-2.5 right-2.5 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-colors duration-100 ${
              fav ? "bg-brand text-white" : "bg-white text-gray-500 hover:text-brand"
            }`}
          >
            <Icon name="heart" filled={fav} />
          </button>

          {/* Quick view overlay */}
          <div className="absolute inset-0 group-hover:bg-black/10 transition-all duration-100 flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-100 bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-full shadow-lg">
              Quick View
            </span>
          </div>
        </div>

        <div className="px-5 pt-4.5 pb-5">
          <h3 className="text-lg font-bold mb-3 truncate">
            <button type="button" className="max-w-full truncate text-gray-800 cursor-pointer">
              {item.name}
            </button>
          </h3>

          <div className="flex items-center justify-between min-h-11">
            <span className="text-[23px] font-extrabold text-brand tabular-nums">${item.price}</span>

            {cartItems[item._id] ? (
              <div
                className="flex items-center gap-1 bg-gray-100 rounded-full p-0.5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  aria-label={`Remove one ${item.name}`}
                  onClick={() => removeFromCart(item._id)}
                  className="w-10 h-10 bg-white text-brand rounded-full shadow-sm flex items-center justify-center cursor-pointer hover:bg-brand-soft transition-colors duration-100"
                >
                  <Icon name="minus" className="w-4 h-4" />
                </button>
                <span className="font-bold text-gray-800 min-w-7 text-center tabular-nums">{cartItems[item._id]}</span>
                <button
                  type="button"
                  aria-label={`Add one more ${item.name}`}
                  onClick={() => addToCart(item._id)}
                  className="bg-brand-btn w-10 h-10 text-white rounded-full flex items-center justify-center cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                aria-label={`Add ${item.name} to basket`}
                onClick={(e) => { e.stopPropagation(); addToCart(item._id); }}
                className="btn-primary text-white font-semibold px-5 min-h-11 rounded-full text-[15px] flex items-center gap-2 cursor-pointer"
              >
                <Icon name="bag" className="w-[17px] h-[17px]" />
                Add
              </button>
            )}
          </div>
        </div>
      </div>

      {showPopup && <ProductPopup item={item} onClose={() => setShowPopup(false)} />}
    </>
  );
};

export default Food_Item;
