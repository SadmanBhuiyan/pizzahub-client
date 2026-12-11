export const CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

export const SIZE_OPTIONS = [
  { value: "Small", label: 'Small (8")', price: 0 },
  { value: "Medium", label: 'Medium (10")', price: 3 },
  { value: "Large", label: 'Large (12")', price: 6 },
];

export const CRUST_OPTIONS = [
  { value: "Classic Hand Tossed", price: 0 },
  { value: "Thin & Crispy", price: 0 },
  { value: "Cheese Burst", price: 2.5 },
  { value: "Gluten Free", price: 3 },
];

export const TOPPING_OPTIONS = [
  { value: "Extra Cheese", price: 1.5, vegetarian: true },
  { value: "Mushrooms", price: 1, vegetarian: true },
  { value: "Olives", price: 1, vegetarian: true },
  { value: "Bell Peppers", price: 1, vegetarian: true },
  { value: "Pepperoni", price: 2, vegetarian: false },
  { value: "Grilled Chicken", price: 2.5, vegetarian: false },
];

export const ORDER_STATUSES = ["pending", "accepted", "rejected", "cancelled"];
export const MENU_STATUSES = ["pending", "approved", "rejected", "inactive"];

export const STATUS_STYLES = {
  pending: "bg-amber-soft text-[#8a5b00] dark:text-amber",
  accepted: "bg-basil-soft text-basil",
  approved: "bg-basil-soft text-basil",
  rejected: "bg-tomato-soft text-tomato",
  cancelled: "bg-muted text-ink-soft",
  inactive: "bg-muted text-ink-soft",
  paid: "bg-basil-soft text-basil",
  failed: "bg-tomato-soft text-tomato",
};

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80";

export const DEMO_PIZZA_IMAGES = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1552539618-7eec9b4d1796?auto=format&fit=crop&w=900&q=80",
];
