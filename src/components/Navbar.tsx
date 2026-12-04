"use client";

import { useStore } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/config/siteConfig";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen, searchQuery, setSearchQuery } =
    useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      {/* Top Announcement Bar */}
      <div className="bg-[#121212] border-b border-[#D4AF37]/15 py-1.5 px-4 text-center text-[11px] tracking-[0.2em] uppercase text-[#D4AF37]">
        {SITE_CONFIG.tagline} &bull; Complimentary Luxury Case &amp; Insured Delivery
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-serif tracking-[0.22em] text-gold-gradient font-bold">
              VISIONX
            </span>
            <span className="text-[10px] tracking-[0.35em] uppercase text-neutral-400 -mt-1">
              EYEWEAR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-neutral-200">
            <Link href="/shop" className="hover:text-[#D4AF37] transition">
              All Eyewear
            </Link>
            <Link
              href="/shop?category=Frame+Men"
              className="hover:text-[#D4AF37] transition"
            >
              Frame Men
            </Link>
            <Link
              href="/shop?category=Frame+Women"
              className="hover:text-[#D4AF37] transition"
            >
              Frame Women
            </Link>
            <Link
              href="/shop?category=Sunglasses+Men"
              className="hover:text-[#D4AF37] transition"
            >
              Sunglasses Men
            </Link>
            <Link
              href="/shop?category=Sunglasses+Women"
              className="hover:text-[#D4AF37] transition"
            >
              Sunglasses Women
            </Link>
            <Link href="/contact" className="hover:text-[#D4AF37] transition">
              Contact
            </Link>
          </nav>

          {/* Right Actions: Search, Wishlist, Admin, Cart */}
          <div className="flex items-center gap-3 sm:gap-4">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center bg-[#141414] border border-[#D4AF37]/25 rounded-full px-3 py-1.5 focus-within:border-[#D4AF37]"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search frames..."
                className="bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none w-32 xl:w-40"
              />
              <button
                type="submit"
                aria-label="Search"
                className="text-[#D4AF37] text-xs hover:text-[#F3E5AB] ml-1"
              >
                🔍
              </button>
            </form>

            <Link
              href="/wishlist"
              className="relative p-2 text-neutral-200 hover:text-[#D4AF37] transition"
              title="Wishlist"
            >
              <span className="text-lg">♡</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/admin"
              className="hidden sm:inline-block text-[11px] uppercase tracking-widest px-3 py-1.5 border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition rounded-sm"
            >
              Admin
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-[#161616] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-white text-xs uppercase tracking-wider rounded-sm transition cursor-pointer"
            >
              <span>Bag</span>
              <span className="bg-[#D4AF37] text-black font-bold text-[11px] px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#D4AF37] text-xl"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E0E0E] border-t border-[#D4AF37]/20 px-4 py-5 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search luxury eyewear..."
              className="flex-1 bg-[#181818] border border-[#D4AF37]/30 px-3 py-2 text-sm text-white rounded-sm focus:outline-none focus:border-[#D4AF37]"
            />
            <button type="submit" className="btn-gold px-4 py-2 text-xs rounded-sm">
              Go
            </button>
          </form>

          <div className="flex flex-col space-y-3 text-sm uppercase tracking-widest text-neutral-200">
            <Link href="/shop" onClick={() => setMobileMenuOpen(false)}>
              All Eyewear
            </Link>
            <Link
              href="/shop?category=Frame+Men"
              onClick={() => setMobileMenuOpen(false)}
            >
              Frame Men
            </Link>
            <Link
              href="/shop?category=Frame+Women"
              onClick={() => setMobileMenuOpen(false)}
            >
              Frame Women
            </Link>
            <Link
              href="/shop?category=Sunglasses+Men"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sunglasses Men
            </Link>
            <Link
              href="/shop?category=Sunglasses+Women"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sunglasses Women
            </Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              Contact &amp; Store
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#D4AF37]"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
