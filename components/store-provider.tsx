"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

type CartLine = { product: Product; quantity: number };
type StoreContextValue = {
  cart: CartLine[];
  count: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("areez-cart");
      if (saved) setCart(JSON.parse(saved) as CartLine[]);
    } catch {
      window.localStorage.removeItem("areez-cart");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("areez-cart", JSON.stringify(cart));
  }, [cart]);

  const value = useMemo<StoreContextValue>(() => ({
    cart,
    count: cart.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    addToCart: (product) => setCart((current) => {
      const line = current.find((item) => item.product.id === product.id);
      return line
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }];
    }),
    removeFromCart: (productId) => setCart((current) => current.filter((line) => line.product.id !== productId)),
  }), [cart]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
