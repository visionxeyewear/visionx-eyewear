"use client";

import React from "react";
import Link from "next/link";
import { Product, useStore } from "@/context/CartContext";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/siteConfig";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  const hasDiscount =
    product.discount_price &&
    product.discount_price > 0 &&
    product.discount_price < product.price;

  const displayPrice = hasDiscount ? product.discount_price! : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discount_price!) / product.price) * 100)
    : 0;

  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/product/${product.id}`
      : `https://visionx-eyewear-ppg4.vercel.app/product/${product.id}`;

  const whatsappLink = getWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I am interested in:\n*${product.name}*\nPrice: ${SITE_CONFIG.currency}${displayPrice}\nLink: ${productUrl}`
  );

  return (
    <div className="luxury-card rounded-sm overflow-hidden flex flex-col justify-between group relative">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {hasDiscount && (
          <span className="bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
            {discountPercent}% OFF
          </span>
        )}
        {product.is_bestseller && (
          <span className="bg-black/85 border border-[#D4AF37]/60 text-[#F3E5AB] text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
            Bestseller
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product)}
        aria-label="Add to Wishlist"
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 border border-[#D4AF37]/30 flex items-center justify-center text-sm hover:border-[#D4AF37] transition cursor-pointer"
      >
        <span className={wishlisted ? "text-[#D4AF37]" : "text-neutral-300"}>
          {wishlisted ? "♥" : "♡"}
        </span>
      </button>

      {/* Product Image */}
      <Link
        href={`/product/${product.id}`}
        className="block relative aspect-[4/3] bg-[#0B0B0B] overflow-hidden"
      >
        <img
          src={
            product.image_url ||
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
          }
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]/80">
            {product.category}
          </p>
          <Link href={`/product/${product.id}`}>
            <h3 className="text-base font-medium text-white group-hover:text-[#F3E5AB] transition mt-1 line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Price Row */}
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-lg font-bold text-[#D4AF37]">
              {SITE_CONFIG.currency}
              {displayPrice.toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span className="text-xs text-neutral-500 line-through">
                {SITE_CONFIG.currency}
                {product.price.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-800/80">
          <button
            onClick={() => addToCart(product, 1, true)}
            className="btn-gold py-2 px-2 text-[11px] rounded-sm cursor-pointer text-center"
          >
            Add to Bag
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-2 text-[11px] uppercase tracking-wider text-center border border-[#D4AF37]/40 text-[#F3E5AB] hover:bg-[#D4AF37]/10 rounded-sm transition"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
