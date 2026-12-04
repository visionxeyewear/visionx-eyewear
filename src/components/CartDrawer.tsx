"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/CartContext";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#0E0E0E] border-l border-[#D4AF37]/30 h-full flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-serif tracking-[0.18em] uppercase text-gold-gradient font-bold">
              Your Luxury Bag
            </h2>
            <p className="text-[11px] text-neutral-400 tracking-wider">
              Complimentary Insured Shipping
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-neutral-400 hover:text-[#D4AF37] text-xl p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cart.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <p className="text-neutral-400 text-sm">
                Your shopping bag is currently empty.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="btn-gold px-6 py-2.5 text-xs rounded-sm cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const unitPrice =
                item.product.discount_price && item.product.discount_price > 0
                  ? item.product.discount_price
                  : item.product.price;

              return (
                <div
                  key={item.product.id}
                  className="flex gap-4 bg-[#151515] border border-[#D4AF37]/15 p-3.5 rounded-sm"
                >
                  <img
                    src={item.product.image_url || "/placeholder-eyewear.png"}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover bg-black border border-neutral-800 rounded-sm"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-sm font-medium text-white line-clamp-1">
                          {item.product.name}
                        </h3>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-xs text-neutral-500 hover:text-red-400 cursor-pointer"
                          title="Remove"
                        >
                          ✕
                        </button>
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        {item.product.category}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#D4AF37]/30 rounded-sm">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="px-2.5 py-0.5 text-xs text-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2.5 text-xs text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="px-2.5 py-0.5 text-xs text-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#D4AF37]">
                        {SITE_CONFIG.currency}
                        {(unitPrice * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#D4AF37]/25 bg-[#0A0A0A] space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-400 uppercase tracking-wider text-xs">
                Subtotal
              </span>
              <span className="text-lg font-bold text-[#F3E5AB]">
                {SITE_CONFIG.currency}
                {subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-[11px] text-neutral-500">
              Taxes included. Free express delivery across India.
            </p>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="block w-full text-center btn-gold py-3.5 text-xs rounded-sm"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
