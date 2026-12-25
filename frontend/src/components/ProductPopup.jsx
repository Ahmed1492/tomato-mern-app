import { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { StoreContext } from "../context/StoreContext";
import { categoryLabel } from "../utils/category";
import { useDialog } from "../utils/useDialog";
import Icon from "./Icon";

const MAX_QUANTITY = 20;

const roundButton =
  "w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-100";

export default function ProductPopup({ item, onClose }) {
  const { cartItems, addToCart, isFavorite, addToFavorites, removeFromFavorites, token } =
    useContext(StoreContext);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  const fav = isFavorite(item._id);
  const inBasket = cartItems[item._id] || 0;

  const toggleFavorite = () => {
    if (!token) { toast.info("Please sign in to save favorites"); return; }
    if (fav) { removeFromFavorites(item._id); toast.success("Removed from favorites"); }
    else { addToFavorites(item._id); toast.success("Added to favorites"); }
  };

  const addToBasket = async () => {
    setAdding(true);
    // The API adds one at a time, so wait for each call to keep the count right
    for (let i = 0; i < quantity; i++) await addToCart(item._id);
    toast.success(`${quantity} × ${item.name} added to your basket`);
    onClose();
  };

  useDialog(dialogRef, closeRef, onClose);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 scrimIn" onClick={onClose} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-popup-title"
        className="popupIn relative w-full max-w-[900px] max-h-[90vh] overflow-y-auto bg-white rounded-[28px] shadow-2xl grid md:grid-cols-2"
      >
        <img src={item.image} alt={item.name} className="w-full h-60 sm:h-80 md:h-full md:min-h-[500px] md:max-h-[90vh] object-cover" />

        <div className="flex flex-col gap-4.5 p-6 md:px-8 md:pt-7 md:pb-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[15px] font-semibold text-brand">{categoryLabel(item.category)}</span>
            <div className="flex gap-2.5">
              <button
                type="button"
                aria-label={fav ? "Remove from favorites" : "Save to favorites"}
                aria-pressed={fav}
                onClick={toggleFavorite}
                className={`${roundButton} ${fav ? "bg-brand text-white" : "bg-gray-100 text-brand hover:bg-brand-soft"}`}
              >
                <Icon name="heart" filled={fav} />
              </button>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                onClick={onClose}
                className={`${roundButton} bg-gray-100 text-gray-800 hover:bg-gray-200`}
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          <h2 id="product-popup-title" className="text-3xl md:text-[38px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-800">
            {item.name}
          </h2>
          <p className="text-[32px] leading-tight font-extrabold text-brand tabular-nums">${item.price}</p>
          <p className="text-[17px] leading-relaxed text-gray-600">{item.description}</p>
          <p className="flex items-center gap-2.5 text-[15px] text-gray-600">
            <Icon name="bolt" className="w-5 h-5 text-brand" />
            Delivered in 30 minutes or less
          </p>

          <div className="mt-auto pt-2 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1">
                <button
                  type="button"
                  aria-label="One less"
                  disabled={quantity === 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className={`${roundButton} bg-white text-gray-800 hover:bg-brand-soft disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <Icon name="minus" />
                </button>
                <span aria-live="polite" className="min-w-9 text-center text-lg font-bold text-gray-800 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="One more"
                  disabled={quantity === MAX_QUANTITY}
                  onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                  className={`${roundButton} bg-white text-gray-800 hover:bg-brand-soft disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <Icon name="plus" />
                </button>
              </div>
              {inBasket > 0 && !adding && (
                <span className="text-[15px] text-gray-600">{inBasket} already in your basket</span>
              )}
            </div>

            <button
              type="button"
              disabled={adding}
              onClick={addToBasket}
              className="btn-primary w-full min-h-[54px] px-6 rounded-full text-white text-[17px] font-semibold flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70"
            >
              <Icon name="bag" />
              Add to basket
              <span className="font-bold tabular-nums">${item.price * quantity}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
