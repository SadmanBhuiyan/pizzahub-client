export const roleHome = (role) => {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
};

export const roleLabel = (role) => {
  if (role === "admin") return "Administrator";
  if (role === "vendor") return "Vendor";
  return "Customer";
};
