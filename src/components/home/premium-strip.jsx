"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Crown } from "lucide-react";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import Rating from "@/components/menu/rating";
import { Badge } from "@/components/ui/badge";

export default function PremiumStrip({ items }) {
  if (!items.length) return null;

  return (
    <section className="page-shell py-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#1e1e1e] px-6 py-10 text-white sm:px-10">
        <div className="pointer-events-none absolute -top-20 right-10 size-64 rounded-full bg-secondary/20 blur-3xl" />
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-2 text-secondary">
              <Crown className="size-4" /> Premium kitchens
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Extra love, extra topping
            </h2>
            <p className="mt-2 max-w-lg text-sm text-white/70">
              Our premium partners bring signature recipes, rare ingredients and
              a little bit of showmanship to every slice.
            </p>
          </div>
          <Badge className="border-secondary/30 bg-secondary/15 text-secondary">
            Premium picks
          </Badge>
        </div>

        <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((item) => (
            <Link
              key={item._id}
              href={`/menu/${item._id}`}
              className="group overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image || FALLBACK_IMAGE}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-secondary-foreground">
                  <Crown className="size-3" /> Premium
                </span>
              </div>
              <div className="space-y-1 p-3">
                <p className="truncate font-semibold">{item.name}</p>
                <p className="truncate text-xs text-white/60">{item.vendorName}</p>
                <div className="flex items-center justify-between pt-1">
                  <Rating value={item.rating} />
                  <span className="text-sm font-bold text-secondary">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>
              <span className="flex items-center justify-between border-t border-white/10 px-3 py-2 text-xs font-semibold text-white/70">
                View pizza <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
