export const roleHome = (role) => {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
};

// Only allow internal paths as post-login destinations. This blocks open
// redirects (https://..., //evil.com) and loops back into the auth pages.
export const safeNextPath = (value) => {
  if (!value || typeof value !== "string") return null;
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  if (value.startsWith("/sign-in") || value.startsWith("/sign-up")) return null;
  return value;
};

export const roleLabel = (role) => {
  if (role === "admin") return "Administrator";
  if (role === "vendor") return "Vendor";
  return "Customer";
};
