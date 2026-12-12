"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getWishlist, toggleWishlist } from "@/lib/api";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const userId = user?.role === "customer" ? user.id : null;

  // Keep the saved ids together with the account they belong to. When the
  // signed-in account changes, stale ids are ignored until the new fetch
  // resolves, so the previous user's wishlist never flashes on screen.
  const [state, setState] = useState({ userId: null, ids: [] });
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    if (!userId) return;

    let active = true;

    getWishlist()
      .then((data) => {
        if (active) setState({ userId, ids: data.wishlist || [] });
      })
      .catch(() => {
        if (active) setState({ userId, ids: [] });
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const ids = useMemo(
    () => (state.userId === userId ? state.ids : []),
    [state, userId]
  );
  const loading = Boolean(userId) && state.userId !== userId;

  const isWishlisted = useCallback(
    (itemId) => ids.includes(itemId),
    [ids]
  );

  const toggle = useCallback(
    async (itemId, itemName) => {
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
        setState({ userId, ids: data.wishlist || [] });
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
    },
    [user, userId]
  );

  const value = useMemo(
    () => ({ ids, isWishlisted, toggle, busyId, loading }),
    [ids, isWishlisted, toggle, busyId, loading]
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
