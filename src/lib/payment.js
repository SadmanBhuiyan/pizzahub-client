import { API_URL } from "@/lib/api";
import { getAuthToken } from "@/lib/auth-client";

// Ask the API to verify the Stripe Checkout Session after the redirect back.
// The server re-fetches the session with the Stripe secret key, so the browser
// can never unlock Premium on its own.
export const checkoutVerify = async (sessionId) => {
  const token = await getAuthToken();

  if (!token) {
    throw new Error("Your session has expired. Please sign in again.");
  }

  const response = await fetch(`${API_URL}/api/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ sessionId }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "We could not verify this payment.");
  }

  return data;
};
