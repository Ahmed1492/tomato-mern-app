// All amounts are in cents, so discounts never pick up rounding errors.
export const DELIVERY_CENTS = 200;

const PROMOS = {
  SAVE10: (subtotal) => Math.round(subtotal * 0.1),
  FREE5: (subtotal) => Math.min(500, subtotal),
};

export const toCents = (price) => Math.round(Number(price) * 100);

// Keep the promo rules in step with frontend/src/utils/pricing.js
export const priceOrder = (items, promoCode = '') => {
  const code = String(promoCode || '').trim().toUpperCase();
  if (code && !Object.hasOwn(PROMOS, code)) throw new Error('Invalid promo code');
  const subtotal = items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0);
  const discount = code ? PROMOS[code](subtotal) : 0;
  return { code, subtotal, discount, total: subtotal - discount + DELIVERY_CENTS };
};
