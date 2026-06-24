"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Added for routing
import { medusa } from "../../medusa";

export default function CartCounter() {
  const router = useRouter(); // Initialize router hook
  const [count, setCount] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false); // Controls if the sidebar is open
  const [cartItems, setCartItems] = useState<any[]>([]); // Holds actual products inside cart
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchCartData = async () => {
    if (typeof window === "undefined") return;
    
    const cartId = localStorage.getItem("medusa_cart_id");
    if (!cartId) {
      setCount(0);
      setCartItems([]);
      return;
    }

    try {
      setIsLoading(true);
      const { cart } = await medusa.store.cart.retrieve(cartId, {
        fields: "+items.thumbnail,+items.title,+items.quantity,+items.unit_price"
      });
      
      const totalItems = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
      setCount(totalItems);
      setCartItems(cart.items || []);
    } catch (error) {
      console.error("Error fetching cart content:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCartData();
    window.addEventListener("cart-updated", fetchCartData);
    return () => {
      window.removeEventListener("cart-updated", fetchCartData);
    };
  }, []);

  // Format cents to readable currency (e.g., 1000 cents -> $10.00)
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount / 100);
  };

  return (
    <>
      {/* CLICKABLE CART BUTTON */}
      <button
        onClick={() => {
          setIsOpen(true);
          fetchCartData(); // Refresh data whenever opened
        }}
        className="relative flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-100 transition cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-4 w-4 text-slate-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
          />
        </svg>
        <span>Cart</span>
        {count > 0 && (
          <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
            {count}
          </span>
        )}
      </button>

      {/* SLIDING SIDEBAR DRAWER OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Dark backdrop blur */}
          <div 
            className="absolute inset-0 bg-slate-500/30 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsOpen(false)} 
          />

          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="pointer-events-auto w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-slate-200">
              
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">Procurement Basket</h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="rounded-md text-slate-400 hover:text-slate-500 focus:outline-none"
                >
                  <span className="sr-only">Close panel</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Sidebar Content (List of Items) */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {isLoading && cartItems.length === 0 ? (
                  <p className="text-sm text-center text-slate-500 py-10">Loading line items...</p>
                ) : cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-sm font-medium text-slate-900">Your basket is empty</p>
                    <p className="text-xs text-slate-400 mt-1">Add items from the clinical catalog to start building your requisition order.</p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {cartItems.map((item) => (
                      <li key={item.id} className="flex py-4 items-center">
                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-1 flex items-center justify-center">
                          {item.thumbnail ? (
                            <img src={item.thumbnail} alt={item.title} className="h-full w-full object-contain" />
                          ) : (
                            <span className="text-[10px] text-slate-400">No Img</span>
                          )}
                        </div>

                        <div className="ml-4 flex flex-1 flex-col">
                          <div>
                            <div className="flex justify-between text-sm font-semibold text-slate-900">
                              <h3 className="line-clamp-1">{item.title}</h3>
                              <p className="ml-4">{formatPrice(item.unit_price * item.quantity)}</p>
                            </div>
                            <p className="mt-1 text-xs text-slate-400">Qty: {item.quantity}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Sidebar Footer Action */}
              {cartItems.length > 0 && (
                <div className="border-t border-slate-100 px-6 py-5 bg-slate-50">
                  <button
                    onClick={() => {
                      setIsOpen(false);       // Close the sidebar panel layout
                      router.push("/checkout"); // Navigate to the procurement checkout screen
                    }}
                    className="w-full flex items-center justify-center rounded-lg bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition cursor-pointer"
                  >
                    Proceed to Requisition Checkout
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}
