"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, MapPin, Store } from "lucide-react";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useWishlist } from "@/lib/wishlist-context";
import { Badge } from "@/components/ui/badge";
import Rating, { VegetarianBadge } from "@/components/menu/rating";

export default function MenuCard({ item, featured = false }) {
  const { isWishlisted, toggle, busyId } = useWishlist();
  const liked = isWishlisted(item._id);
  const bestSeller = (item.rating || 0) >= 4.6;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-card ring-1 ring-foreground/8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5 ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      <button
        type="button"
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        disabled={busyId === item._id}
        onClick={() => toggle(item._id, item.name)}
        className={`absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full backdrop-blur transition ${
          liked
            ? "bg-primary text-primary-foreground"
            : "bg-white/90 text-ink hover:bg-white dark:bg-black/60 dark:text-white"
        }`}
      >
        <Heart className={`size-4 ${liked ? "fill-current" : ""}`} />
      </button>

      <Link href={`/menu/${item._id}`} className="flex flex-1 flex-col">
        <div
          className={`relative w-full overflow-hidden ${
            featured ? "aspect-[16/9]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={item.image || FALLBACK_IMAGE}
            alt={item.name}
            fill
            sizes={featured ? "(max-width: 640px) 100vw, 55vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.isFeatured && (
              <Badge className="border-amber/30 bg-secondary font-bold text-secondary-foreground">
                Premium
              </Badge>
            )}
            {bestSeller && (
              <Badge className="border-amber/30 bg-amber-soft font-bold text-[#bc571d]">
                Best seller
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg leading-tight font-semibold">
              {item.name}
            </h3>
            <VegetarianBadge show={item.isVegetarian} />
          </div>

          <p className="line-clamp-2 text-sm text-ink-soft">{item.description}</p>

          <p className="flex items-center gap-1 text-xs text-ink-soft">
            <Store className="size-3.5" />
            <span className="truncate">{item.vendorName}</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
            <span className="rounded-full bg-surface px-2 py-0.5 font-medium ring-1 ring-border">
              {item.category}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                <span className="truncate">{item.location}</span>
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between pt-2">
            <Rating value={item.rating} count={item.ratingCount} />
            <div className="text-right">
              <span className="block text-[10px] font-semibold tracking-wide text-ink-soft uppercase">
                from
              </span>
              <span className="font-display text-lg font-bold text-primary">
                {formatPrice(item.price)}
              </span>
            </div>
          </div>
        </div>

        <span className="mx-4 mb-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
          View details <ArrowRight className="size-4" />
        </span>
      </Link>
    </article>
  );
}
