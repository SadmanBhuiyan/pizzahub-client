import { getAuthToken } from "@/lib/auth-client";

export const API_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const { token, body, headers, ...rest } = options;

  const isFormData = body instanceof FormData;

  const res = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...rest,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

const authRequest = async (path, options = {}) => {
  const token = await getAuthToken();
  if (!token) throw new Error("Your session has expired. Please sign in again.");
  return request(path, { ...options, token });
};

const queryString = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "" && value !== "All") {
      query.set(key, value);
    }
  });
  const text = query.toString();
  return text ? `?${text}` : "";
};

// ---------- Public menu ----------
export const getMenu = (params = {}) =>
  request(`/api/menu${queryString(params)}`);

export const getFeaturedMenu = (limit = 8) =>
  request(`/api/menu/featured?limit=${limit}`);

export const getMenuItem = (id) => request(`/api/menu/${id}`);

// ---------- Profile ----------
export const getProfile = () => authRequest("/api/profile");
export const updateProfile = (body) =>
  authRequest("/api/profile", { method: "PATCH", body });

// ---------- Uploads ----------
export const uploadImage = (file) => {
  const form = new FormData();
  form.append("image", file);
  return authRequest("/api/uploads", { method: "POST", body: form });
};

// ---------- Wishlist ----------
export const getWishlist = () => authRequest("/api/wishlist");
export const toggleWishlist = (itemId) =>
  authRequest(`/api/wishlist/${itemId}`, { method: "POST" });

// ---------- Customer ----------
export const createOrder = (body) =>
  authRequest("/api/orders", { method: "POST", body });
export const getCustomerOrders = () => authRequest("/api/customer/orders");
export const getCustomerOverview = () => authRequest("/api/customer/overview");
export const cancelOrder = (id) =>
  authRequest(`/api/orders/${id}/cancel`, { method: "PATCH" });
export const getOrder = (id) => authRequest(`/api/orders/${id}`);

// ---------- Vendor ----------
export const getVendorMenu = () => authRequest("/api/vendor/menu");
export const getVendorItem = (id) => authRequest(`/api/vendor/menu/${id}`);
export const createMenuItem = (body) =>
  authRequest("/api/vendor/menu", { method: "POST", body });
export const updateMenuItem = (id, body) =>
  authRequest(`/api/vendor/menu/${id}`, { method: "PATCH", body });
export const deleteMenuItem = (id) =>
  authRequest(`/api/vendor/menu/${id}`, { method: "DELETE" });
export const setItemAvailability = (id, isAvailable) =>
  authRequest(`/api/vendor/menu/${id}/availability`, {
    method: "PATCH",
    body: { isAvailable },
  });
export const getVendorOrders = () => authRequest("/api/vendor/orders");
export const getVendorOverview = () => authRequest("/api/vendor/overview");
export const acceptOrder = (id) =>
  authRequest(`/api/orders/${id}/accept`, { method: "PATCH" });
export const rejectOrder = (id) =>
  authRequest(`/api/orders/${id}/reject`, { method: "PATCH" });

// ---------- Admin ----------
export const getAdminOverview = () => authRequest("/api/admin/overview");
export const getAdminUsers = (params = {}) =>
  authRequest(`/api/admin/users${queryString(params)}`);
export const setUserBlocked = (id, isBlocked) =>
  authRequest(`/api/admin/users/${id}/block`, {
    method: "PATCH",
    body: { isBlocked },
  });
export const getAdminMenu = (params = {}) =>
  authRequest(`/api/admin/menu${queryString(params)}`);
export const setMenuStatus = (id, status) =>
  authRequest(`/api/admin/menu/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
export const deleteAdminMenuItem = (id) =>
  authRequest(`/api/admin/menu/${id}`, { method: "DELETE" });
export const getAdminTransactions = () =>
  authRequest("/api/admin/transactions");

// ---------- Payments ----------
export const createCheckoutSession = () =>
  authRequest("/api/payments/checkout", { method: "POST" });
export const getPaymentStatus = (sessionId) =>
  authRequest(`/api/payments/status?session_id=${sessionId}`);
