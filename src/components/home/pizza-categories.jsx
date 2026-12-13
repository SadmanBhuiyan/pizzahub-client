"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChefHat,
  Coffee,
  Drumstick,
  Leaf,
  Pizza,
  UtensilsCrossed,
} from "lucide-react";
import { CATEGORIES } from "@/lib/constants";

const categoryMeta = {
  "Classic Pizzas": { icon: Pizza, text: "Timeless favourites" },
  "Vegetarian Pizzas": { icon: Leaf, text: "Garden-fresh picks" },
  "Meat Lovers": { icon: Drumstick, text: "Loaded and hearty" },
  "Specialty / Gourmet Pizzas": { icon: ChefHat, text: "Chef-crafted specials" },
  "Sides & Appetizers": { icon: UtensilsCrossed, text: "Perfect to share" },
  "Beverages & Desserts": { icon: Coffee, text: "Something sweet" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function PizzaCategories() {
  return (
    <section className="page-shell py-16 lg:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-primary">Explore by craving</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Pizza categories
          </h2>
          <p className="mt-2 max-w-lg text-ink-soft">
            From classic slices to gourmet specials, pick a category and jump
            straight into the menu.
          </p>
        </div>
        <Link
          href="/menu"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          View everything <ArrowRight className="size-4" />
        </Link>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {CATEGORIES.map((category) => {
          const meta = categoryMeta[category] || { icon: Pizza, text: "" };
          const Icon = meta.icon;

          return (
            <motion.div key={category} variants={fadeUp}>
              <Link
                href={`/menu?category=${encodeURIComponent(category)}`}
                className="group flex h-full items-center gap-4 rounded-3xl bg-card p-5 ring-1 ring-foreground/8 transition hover:-translate-y-0.5 hover:ring-primary/40"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary/20 text-[#8a5b00] transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-semibold">
                    {category}
                  </span>
                  <span className="block text-sm text-ink-soft">{meta.text}</span>
                </span>
                <ArrowRight className="ml-auto size-4 shrink-0 text-ink-soft transition group-hover:text-primary" />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
