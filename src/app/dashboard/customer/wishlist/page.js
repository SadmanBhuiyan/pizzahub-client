"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { getWishlist } from "@/lib/api";
import { useWishlist } from "@/lib/wishlist-context";
import { DashboardHeading, EmptyState } from "@/components/dashboard/ui";
import MenuCard from "@/components/menu/menu-card";
import MenuGridSkeleton from "@/components/menu/menu-grid-skeleton";
import { buttonVariants } from "@/components/ui/button";

export default function WishlistPage() {
  const { ids, loading: wishlistLoading } = useWishlist();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getWishlist()
      .then((data) => {
        if (active) setItems(data.items || []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Wishlist"
        title="Saved for later"
        description="Your favourite pizzas live here. Tap the heart again to remove one."
      />

      {loading || wishlistLoading ? (
        <MenuGridSkeleton count={3} />
      ) : error ? (
        <EmptyState
          title="We could not load your wishlist"
          description={error}
          icon={Heart}
        />
      ) : items.filter((item) => ids.includes(item._id)).length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Tap the heart on any pizza to save it here for later."
          icon={Heart}
          action={<Link href="/menu" className={buttonVariants({ size: "sm" })}>Find a pizza</Link>}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {items
            .filter((item) => ids.includes(item._id))
            .map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
        </div>
      )}
    </div>
  );
}
