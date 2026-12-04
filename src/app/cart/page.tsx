"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/CartContext";
import { SITE_CONFIG } from "@/config/siteConfig";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal, clearCart } =
    useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 border-b border-[#D4AF37]/25 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
            Shopping Bag
          </p>
          <h1 className="text-3xl font-serif text-white mt-1">
            Your Selected Eyewear
          </h1>
        </div>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-red-400 transition cursor-pointer"
          >
            Clear Bag
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="luxury-card rounded-sm p-12 text-center space-y-5">
          <p className="text-neutral-300 text-base">
            Your luxury bag is currently empty.
          </p>
          <Link
            href="/shop"
            className="inline-block btn-gold px-7 py-3 text-xs rounded-sm"
          >
            Browse Eyewear Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const unitPrice =
                item.product.discount_price && item.product.discount_price > 0
                  ? item.product.discount_price
                  : item.product.price;
              const imgSrc =
                item.product.image_url ||
                item.image_url ||
                item.image ||
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80";

              return (
                <div
                  key={item.product.id}
                  className="luxury-card p-4 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <Link href={`/product/${item.product.id}`}>
                      <img
                        src={imgSrc}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover bg-black border border-[#D4AF37]/20 rounded-sm"
                      />
                    </Link>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                        {item.product.category}
                      </p>
                      <Link href={`/product/${item.product.id}`}>
                        <h2 className="text-base font-medium text-white hover:text-[#F3E5AB] transition">
                          {item.product.name}
                        </h2>
                      </Link>
                      <p className="text-sm text-[#D4AF37] font-semibold mt-1">
                        {SITE_CONFIG.currency}
                        {unitPrice.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-800">
                    <div className="flex items-center border border-[#D4AF37]/35 rounded-sm">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-3 py-1 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="px-3 text-sm text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="px-3 py-1 text-sm text-[#D4AF37] hover:bg-[#D4AF37]/10 cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-base font-bold text-[#F3E5AB] min-w-[85px] text-right">
                      {SITE_CONFIG.currency}
                      {(unitPrice * item.quantity).toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-xs text-neutral-500 hover:text-red-400 cursor-pointer"
                      title="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="luxury-card p-6 rounded-sm h-fit space-y-5">
            <h2 className="text-lg font-serif uppercase tracking-wider text-gold-gradient font-bold border-b border-[#D4AF37]/20 pb-3">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-neutral-300">
                <span>Subtotal</span>
                <span>
                  {SITE_CONFIG.currency}
                  {subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Insured Shipping</span>
                <span className="text-emerald-400 uppercase text-xs tracking-wider">
                  Complimentary
                </span>
              </div>
              <div className="border-t border-neutral-800 pt-3 flex justify-between text-base font-bold text-[#F3E5AB]">
                <span>Total</span>
                <span>
                  {SITE_CONFIG.currency}
                  {subtotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full text-center btn-gold py-3.5 text-xs rounded-sm"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/shop"
              className="block w-full text-center py-2.5 text-xs uppercase tracking-widest border border-[#D4AF37]/30 text-neutral-300 hover:text-[#D4AF37] rounded-sm transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
