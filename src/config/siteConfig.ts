export const SITE_CONFIG = {
  brandName: "VisionX Eyewear",
  tagline: "Discover Your Perfect Look",
  description: "Ultra-luxury handcrafted frames and polarized sunglasses engineered for timeless elegance.",
  currency: "₹",
  
  // 🔴 REPLACE WITH YOUR ACTUAL WHATSAPP NUMBER (Include country code 91, no '+' or spaces)
  whatsappNumber: "7887670976",
  
  // 🔴 REPLACE WITH YOUR ACTUAL INSTAGRAM URL & HANDLE
  instagramHandle: "@visionx.eyewear",
  instagramUrl: "https://instagram.com/visionx.eyewear",
  
  // 🔴 REPLACE WITH YOUR ACTUAL SHOP DETAILS
  contactEmail: "concierge@visionxeyewear.com",
  contactPhone: "+91 98765 43210",
  shopAddress: "Flagship Boutique, FC Road, Pune, Maharashtra 411004, India",
  
  // 🔴 REPLACE WITH YOUR GOOGLE MAPS EMBED SRC URL
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.249857042619!2d73.8415473148927!3d18.51760798741073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c079d4c6d387%3A0x2ef12f3e384c82a!2sFergusson%20College%20Rd%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin",

  // Categories matching your VisionX Eyewear catalog
  categories: [
    { name: "Frame Men", slug: "frame-men" },
    { name: "Frame Women", slug: "frame-women" },
    { name: "Sunglasses Men", slug: "sunglasses-men" },
    { name: "Sunglasses Women", slug: "sunglasses-women" },
  ],
};

// Helper to generate dynamic WhatsApp links
export function getWhatsAppUrl(message: string) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}
