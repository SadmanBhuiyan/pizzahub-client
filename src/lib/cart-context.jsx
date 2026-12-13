"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "pizzahub-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  // Write immediately as well: navigation right after an action can unmount
  // this provider before the effect above runs.
  const persist = (next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable in private mode; the in-memory cart still works.
    }
  };

  const addItem = (line) => {
    const existing = items.find((item) => item.cartKey === line.cartKey);
    const next = existing
      ? items.map((item) =>
          item.cartKey === line.cartKey
            ? { ...item, quantity: item.quantity + line.quantity }
            : item
        )
      : [...items, line];

    setItems(next);
    persist(next);
    setIsOpen(true);
  };

  const updateQuantity = (cartKey, quantity) => {
    const next =
      quantity < 1
        ? items.filter((item) => item.cartKey !== cartKey)
        : items.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity } : item
          );

    setItems(next);
    persist(next);
  };

  const removeItem = (cartKey) => {
    const next = items.filter((item) => item.cartKey !== cartKey);
    setItems(next);
    persist(next);
  };

  const clearCart = () => {
    setItems([]);
    persist([]);
  };

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      count,
      subtotal,
    }),
    [items, isOpen, count, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};
