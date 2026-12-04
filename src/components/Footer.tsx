"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/siteConfig";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#060606] border-t border-[#D4AF37]/25 pt-16 pb-10 text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-800/80">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-serif tracking-[0.22em] text-gold-gradient font-bold">
                VISIONX
              </span>
              <span className="block text-[10px] tracking-[0.35em] uppercase text-neutral-400">
                EYEWEAR
              </span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <form onSubmit={handleSubscribe} className="pt-2 space-y-2">
              <label className="block text-[11px] uppercase tracking-widest text-[#D4AF37]">
                VIP Gold Newsletter
              </label>
              <div className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-[#141414] border border-[#D4AF37]/30 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37] rounded-l-sm"
                />
                <button
                  type="submit"
                  className="btn-gold px-4 py-2 text-xs rounded-r-sm cursor-pointer"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-400">
                  Welcome to the VisionX Gold Circle.
                </p>
              )}
            </form>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/shop" className="hover:text-[#D4AF37] transition">
                  Shop All Eyewear
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Frame+Men"
                  className="hover:text-[#D4AF37] transition"
                >
                  Frame Men
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Frame+Women"
                  className="hover:text-[#D4AF37] transition"
                >
                  Frame Women
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Sunglasses+Men"
                  className="hover:text-[#D4AF37] transition"
                >
                  Sunglasses Men
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Sunglasses+Women"
                  className="hover:text-[#D4AF37] transition"
                >
                  Sunglasses Women
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Client Services
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/wishlist" className="hover:text-[#D4AF37] transition">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#D4AF37] transition">
                  Checkout &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37] transition">
                  Boutique &amp; Map
                </Link>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I have a query.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition"
                >
                  WhatsApp Support
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#D4AF37] transition">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique & Social */}
          <div className="space-y-3 text-xs">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
              Flagship Boutique
            </h3>
            <p className="text-neutral-400 leading-relaxed">
              {SITE_CONFIG.shopAddress}
            </p>
            <p className="text-neutral-300">{SITE_CONFIG.contactPhone}</p>
            <p className="text-neutral-300">{SITE_CONFIG.contactEmail}</p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline uppercase tracking-wider text-[11px]"
              >
                Instagram ({SITE_CONFIG.instagramHandle})
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p className="tracking-widest uppercase text-[#D4AF37]/70">
            Crafted in Luxury Black &amp; Gold
          </p>
        </div>
      </div>
    </footer>
  );
}
