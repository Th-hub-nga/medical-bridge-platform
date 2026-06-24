"use client";

import { useState } from "react";
import { medusa, getOrCreateCart } from "../../medusa"; // Fixed path to reach outside the app folder

interface AddToCartButtonProps {
  variants: any[];
}

export default function AddToCartButton({ variants }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    // If the product doesn't have any variants configured, stop.
    if (!variants || variants.length === 0) {
      alert("This medical product has no selectable variants.");
      return;
    }

    setIsAdding(true);
    try {
      // 1. Get or create our active session cart
      const cartId = await getOrCreateCart();
      
      if (!cartId) throw new Error("Could not initialize cart session.");

      // 2. Select the first available variant ID of the product
      const variantId = variants[0].id;

      // 3. Add 1 unit to the cart (Fixed method for newer Medusa SDK)
      await medusa.store.cart.createLineItem(cartId, {
        variant_id: variantId,
        quantity: 1,
      });

      // 4. Trigger the custom event so the Navbar Cart Sidebar refreshes instantly
      window.dispatchEvent(new Event("cart-updated"));

      alert("Successfully added item to procurement cart!");
    } catch (error) {
      console.error("Cart addition error:", error);
      alert("Failed to add item to cart. Please try again.");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding}
      className="mt-4 w-full flex items-center justify-center rounded-lg border border-transparent bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 transition"
    >
      {isAdding ? "Adding to Cart..." : "Add to Procurement Cart"}
    </button>
  );
}