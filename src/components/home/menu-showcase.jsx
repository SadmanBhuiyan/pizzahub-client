"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/constants";
import MenuCard from "@/components/menu/menu-card";
import MenuGridSkeleton from "@/components/menu/menu-grid-skeleton";
import { buttonVariants } from "@/components/ui/button";

export default function MenuShowcase({ items, loading }) {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const list =
      category === "All"
        ? items
        : items.filter((item) => item.category === category);
    return list.slice(0, category === "All" ? 6 : 9);
  }, [items, category]);

  return (
    <section className="page-shell py-16 lg:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-primary">Fresh out of the oven</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Find your flavour
          </h2>
          <p className="mt-2 max-w-lg text-ink-soft">
            Classic crowd-pleasers, veggie favourites and gourmet specials from
            kitchens near you.
          </p>
        </div>
        <Link
          href="/menu"
          className={buttonVariants({
            variant: "outline",
            className: "shrink-0 rounded-full",
          })}
        >
          See full menu <ArrowRight />
        </Link>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {["All", ...CATEGORIES].map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => setCategory(entry)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition ${
              category === entry
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-surface text-ink-soft ring-1 ring-border hover:text-ink"
            }`}
          >
            {entry}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <MenuGridSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 text-center">
            <p className="font-semibold">No pizzas in this category yet.</p>
            <p className="mt-1 text-sm text-ink-soft">
              Check back soon or explore another category.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <MenuCard key={item._id} item={item} featured={index === 0} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
