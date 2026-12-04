"use client";

import React from "react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/siteConfig";

export default function FloatingWhatsApp() {
  const url = getWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like assistance with your eyewear collection.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with VisionX Eyewear on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#121212] hover:bg-[#1A1A1A] text-[#F3E5AB] border border-[#D4AF37] px-4 py-3 rounded-full shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-105 group"
    >
      <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
      <span className="text-xs font-semibold uppercase tracking-widest">
        WhatsApp Concierge
      </span>
    </a>
  );
}
