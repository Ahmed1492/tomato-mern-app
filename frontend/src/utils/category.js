// Category names differ slightly between the menu list, the admin form and the
// database ("salad" / "Salad", "Pure-Veg " / "Pure Veg"), so compare a key.
export const categoryKey = (name = "") => name.toLowerCase().replace(/[^a-z]/g, "");

const LABELS = { salad: "Salad", deserts: "Desserts", pureveg: "Pure Veg" };

export const categoryLabel = (name = "") => LABELS[categoryKey(name)] || name.trim();
