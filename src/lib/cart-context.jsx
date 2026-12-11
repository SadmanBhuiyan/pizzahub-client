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

  const addItem = (line) => {
    setItems((current) => {
      const existing = current.find((item) => item.cartKey === line.cartKey);
      if (existing) {
        return current.map((item) =>
          item.cartKey === line.cartKey
            ? { ...item, quantity: item.quantity + line.quantity }
            : item
        );
      }
      return [...current, line];
    });
    setIsOpen(true);
  };

  const updateQuantity = (cartKey, quantity) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.cartKey !== cartKey));
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (cartKey) =>
    setItems((current) => current.filter((item) => item.cartKey !== cartKey));

  const clearCart = () => setItems([]);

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
