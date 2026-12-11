"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getWishlist, toggleWishlist } from "@/lib/api";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [ids, setIds] = useState([]);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let active = true;

    if (!user || user.role !== "customer") {
      setIds([]);
      return;
    }

    getWishlist()
      .then((data) => {
        if (active) setIds(data.wishlist || []);
      })
      .catch(() => {
        if (active) setIds([]);
      });

    return () => {
      active = false;
    };
  }, [user?.id, user?.role]);

  const isWishlisted = (itemId) => ids.includes(itemId);

  const toggle = async (itemId, itemName) => {
    if (!user) {
      toast.error("Please sign in to save pizzas to your wishlist.");
      return;
    }

    if (user.role !== "customer") {
      toast.error("Only customer accounts can use the wishlist.");
      return;
    }

    setBusyId(itemId);
    try {
      const data = await toggleWishlist(itemId);
      setIds(data.wishlist || []);
      const saved = (data.wishlist || []).includes(itemId);
      toast.success(
        saved
          ? `${itemName || "Pizza"} added to your wishlist`
          : `${itemName || "Pizza"} removed from your wishlist`
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const value = useMemo(
    () => ({ ids, isWishlisted, toggle, busyId }),
    [ids, busyId]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
};
