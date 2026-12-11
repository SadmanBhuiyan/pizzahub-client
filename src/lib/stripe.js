import { loadStripe } from "@stripe/stripe-js";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

let stripePromise;

// Shared Stripe.js loader for the browser. Checkout itself is a hosted
// redirect, but the publishable key stays available for Stripe Elements.
export const getStripe = () => {
  if (!publishableKey) return null;

  if (!stripePromise) {
    stripePromise = loadStripe(publishableKey);
  }

  return stripePromise;
};
