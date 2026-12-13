"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Search, SlidersHorizontal } from "lucide-react";
import { getMenu } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import MenuCard from "@/components/menu/menu-card";
import MenuGridSkeleton from "@/components/menu/menu-grid-skeleton";
import { Input } from "@/components/ui/input";

const sortOptions = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
];

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell py-12">
          <MenuGridSkeleton count={9} />
        </div>
      }
    >
      <MenuBrowser />
    </Suspense>
  );
}

function MenuBrowser() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  // Category cards on the home page link here with ?category=...
  const [category, setCategory] = useState(() => {
    const fromUrl = searchParams.get("category");
    return fromUrl && CATEGORIES.includes(fromUrl) ? fromUrl : "All";
  });
  const [location, setLocation] = useState("All");
  const [sort, setSort] = useState("popular");

  useEffect(() => {
    let active = true;

    getMenu({ limit: 100 })
      .then((data) => {
        if (active) setItems(data.items || []);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const locations = useMemo(() => {
    return [...new Set(items.map((item) => item.location).filter(Boolean))].sort();
  }, [items]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    let list = items.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesLocation = location === "All" || item.location === location;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.vendorName.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term);
      return matchesCategory && matchesLocation && matchesSearch;
    });

    list = [...list].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      return (b.rating || 0) - (a.rating || 0);
    });

    return list;
  }, [items, category, location, search, sort]);

  return (
    <div className="page-shell py-10 lg:py-14">
      <div className="max-w-2xl">
        <p className="eyebrow text-primary">The full menu</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Pick your next favourite slice
        </h1>
        <p className="mt-3 text-ink-soft">
          Every pizza is made to order by a local kitchen. Search by name or
          shop, then customize your size, crust and toppings.
        </p>
      </div>

      <div className="mt-8 rounded-3xl bg-card p-4 ring-1 ring-foreground/8 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search pizzas, shops or ingredients..."
              className="h-11 bg-surface pl-9"
              aria-label="Search the menu"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MapPin className="size-4 text-ink-soft" />
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              aria-label="Filter by location"
              className="h-11 rounded-xl border border-border bg-surface px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="All">All locations</option>
              {locations.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>

            <SlidersHorizontal className="size-4 text-ink-soft" />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort menu"
              className="h-11 rounded-xl border border-border bg-surface px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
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
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-ink-soft">
          <span className="font-bold text-ink">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "pizza" : "pizzas"} found
          {category !== "All" ? ` in ${category}` : ""}
          {location !== "All" ? ` near ${location}` : ""}
        </p>
        {(search || category !== "All" || location !== "All" || sort !== "popular") && !loading && (
          <button
            type="button"
            className="text-sm font-semibold text-primary hover:underline"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setLocation("All");
              setSort("popular");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-4">
        {loading ? (
          <MenuGridSkeleton count={9} />
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-surface p-12 text-center">
            <p className="font-display text-xl font-semibold">No pizzas found</p>
            <p className="mt-1 text-sm text-ink-soft">
              Try a different search or category — the oven is still warm.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <MenuCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
