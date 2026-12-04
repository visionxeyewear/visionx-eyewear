"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  discount_price?: number | null;
  image?: string | null;
  image_url: string;
  gallery_images?: string[] | null;
  category: string;
  description?: string | null;
  frame_material?: string | null;
  lens_type?: string | null;
  is_featured?: boolean;
  is_bestseller?: boolean;
  is_new_arrival?: boolean;
  stock?: number;
}

export interface CartItem {
  id?: string;
  name?: string;
  price?: number;
  image?: string;
  image_url?: string;
  product: Product;
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  cartItems: CartItem[];
  wishlist: Product[];
  isCartOpen: boolean;
  searchQuery: string;
  setIsCartOpen: (open: boolean) => void;
  setSearchQuery: (q: string) => void;
  addToCart: (product: any, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  totalItems: number;
  subtotal: number;
  totalPrice: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedCart = localStorage.getItem("visionx_cart");
      const savedWishlist = localStorage.getItem("visionx_wishlist");
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        const normalized = Array.isArray(parsed)
          ? parsed.map((item: any) =>
              item.product
                ? {
                    ...item,
                    image: item.image || item.image_url || item.product?.image_url || "",
                    image_url: item.image_url || item.image || item.product?.image_url || "",
                  }
                : {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image || item.image_url || "",
                    image_url: item.image_url || item.image || "",
                    product: item,
                    quantity: item.quantity || 1,
                  }
            )
          : [];
        setCart(normalized);
      }
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error("Error loading store state:", e);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("visionx_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Error saving cart:", e);
    }
  }, [cart, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("visionx_wishlist", JSON.stringify(wishlist));
    } catch (e) {
      console.error("Error saving wishlist:", e);
    }
  }, [wishlist, mounted]);

  const addToCart = (rawProduct: any, quantity = 1, openDrawer = true) => {
    const product: Product = rawProduct.product ? rawProduct.product : rawProduct;
    const imgUrl = product.image_url || product.image || "";

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.discount_price || product.price,
          image: imgUrl,
          image_url: imgUrl,
          product: { ...product, image_url: imgUrl },
          quantity,
        },
      ];
    });
    if (openDrawer) setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: string) =>
    wishlist.some((p) => p.id === productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce((acc, item) => {
    const activePrice =
      item.product.discount_price && item.product.discount_price > 0
        ? item.product.discount_price
        : item.product.price;
    return acc + activePrice * item.quantity;
  }, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartItems: cart,
        wishlist,
        isCartOpen,
        searchQuery,
        setIsCartOpen,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        totalItems: cartCount,
        subtotal,
        totalPrice: subtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const StoreProvider = CartProvider;

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside CartProvider");
  return ctx;
}

export const useCart = useStore;
