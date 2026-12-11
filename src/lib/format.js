export const formatPrice = (value) => {
  const amount = Number(value) || 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateTime = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const toDateInput = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return date.toISOString().slice(0, 10);
};

export const todayInput = () => new Date().toISOString().slice(0, 10);

export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "PH";

export const titleCase = (value = "") =>
  value.charAt(0).toUpperCase() + value.slice(1);
