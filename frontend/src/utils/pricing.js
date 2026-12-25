// Shown to the customer only. The backend works out the real total, so keep
// these rules in step with backend/src/utils/pricing.js
export const DELIVERY_FEE = 2;

const toCents = (price) => Math.round(Number(price) * 100);

const PROMOS = {
  SAVE10: (subtotal) => Math.round(subtotal * 0.1),
  FREE5: (subtotal) => Math.min(500, subtotal),
};

export const cleanPromo = (code) => code.trim().toUpperCase();
export const isPromo = (code) => Object.hasOwn(PROMOS, cleanPromo(code));

export const priceCart = (subtotal, promoCode) => {
  const cents = toCents(subtotal);
  const discount = isPromo(promoCode) ? PROMOS[cleanPromo(promoCode)](cents) : 0;
  const delivery = cents > 0 ? toCents(DELIVERY_FEE) : 0;
  return { deliveryFee: delivery / 100, discount: discount / 100, total: (cents - discount + delivery) / 100 };
};
