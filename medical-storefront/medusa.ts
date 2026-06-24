import Medusa from "@medusajs/js-sdk"

export const medusa = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000",
  publishableKey: process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
  authFetch: (url: string, options: Record<string, any> = {}) => {
    options.credentials = "include"
    return fetch(url, options)
  },
})

// HELPER: Get an existing cart ID from the browser or create a new one from the backend
export const getOrCreateCart = async () => {
  // Client-side guard to make sure localStorage exists (prevents Next.js SSR crashes)
  if (typeof window === "undefined") return null;

  let cartId = localStorage.getItem("medusa_cart_id");

  if (!cartId) {
    try {
      // Create an empty cart using Medusa v2 format
      const { cart } = await medusa.store.cart.create();
      cartId = cart.id;
      localStorage.setItem("medusa_cart_id", cartId);
    } catch (error) {
      console.error("Failed to create a shopping cart:", error);
    }
  }

  return cartId;
};