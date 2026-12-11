"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bike, Clock, Leaf, ShieldCheck, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-secondary/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full bg-basil/15 blur-3xl" />

      <div className="page-shell relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-8 lg:py-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-basil-soft px-3 py-1.5 text-xs font-bold tracking-wide text-basil uppercase"
          >
            <Leaf className="size-3.5" />
            Fresh from local kitchens
          </motion.span>

          <motion.h1 variants={fadeUp} className="display-title mt-5 max-w-xl">
            Good pizza.
            <br />
            <span className="text-primary">Great mood.</span>
            <br />
            Delivered.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            Discover handcrafted pies from the best pizza shops in town. Pick
            your size, crust and toppings — we take care of the rest.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu" className={buttonVariants({ size: "lg", className: "h-11 px-6 text-base" })}>
              Browse the menu
              <ArrowRight />
            </Link>
            <Link
              href="/sign-up?role=vendor"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-11 px-6 text-base",
              })}
            >
              Sell your pizza
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <div>
              <p className="flex items-center gap-1 font-display text-2xl font-bold">
                4.9
                <Star className="size-4 fill-secondary text-secondary" />
              </p>
              <p className="text-xs text-ink-soft">2,400+ happy eaters</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-display text-2xl font-bold">30 min</p>
              <p className="text-xs text-ink-soft">Average delivery</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-display text-2xl font-bold">18</p>
              <p className="text-xs text-ink-soft">Local pizza partners</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] ring-1 ring-foreground/10">
            <Image
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80"
              alt="A freshly baked margherita pizza on a wooden table"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl bg-card p-3 pr-5 shadow-xl ring-1 ring-foreground/8 sm:left-6"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-basil-soft text-basil">
              <Bike className="size-5" />
            </span>
            <div>
              <p className="text-sm font-bold">Order delivered</p>
              <p className="text-xs text-ink-soft">Hot, fresh and on time</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-4 right-2 flex items-center gap-2 rounded-2xl bg-card px-4 py-3 shadow-xl ring-1 ring-foreground/8 sm:right-6"
          >
            <Clock className="size-4 text-primary" />
            <span className="text-sm font-bold">25–30 min</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-border bg-surface">
        <div className="page-shell grid gap-4 py-5 text-sm font-semibold sm:grid-cols-3">
          <p className="flex items-center justify-center gap-2 text-ink-soft">
            <Bike className="size-4 text-primary" /> Free delivery over $25
          </p>
          <p className="flex items-center justify-center gap-2 text-ink-soft">
            <Leaf className="size-4 text-basil" /> Fresh dough, made daily
          </p>
          <p className="flex items-center justify-center gap-2 text-ink-soft">
            <ShieldCheck className="size-4 text-secondary" /> Secure checkout
          </p>
        </div>
      </div>
    </section>
  );
}
