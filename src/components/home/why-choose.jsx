"use client";

import { motion } from "framer-motion";
import { ChefHat, CreditCard, MapPin, Timer } from "lucide-react";

const benefits = [
  {
    icon: MapPin,
    title: "Local kitchens, real people",
    text: "Every pie comes from a neighbourhood pizza shop you can discover and support.",
  },
  {
    icon: ChefHat,
    title: "Made to order",
    text: "Choose a size, crust and toppings. Your pizza is built fresh after you order, never before.",
  },
  {
    icon: Timer,
    title: "Track every slice",
    text: "Follow your order from pending to accepted, and cancel any pending order yourself.",
  },
  {
    icon: CreditCard,
    title: "Secure, honest checkout",
    text: "Payments are handled safely, and vendors only unlock Premium after a verified payment.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function WhyChoose() {
  return (
    <section className="page-shell py-16 lg:py-20">
      <div className="text-center">
        <p className="eyebrow text-primary">Why choose us</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          Why Choose PizzaHub?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          A pizza platform built around local shops, honest pricing and a
          checkout you can trust.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {benefits.map((benefit) => (
          <motion.div
            key={benefit.title}
            variants={fadeUp}
            className="rounded-3xl bg-card p-6 ring-1 ring-foreground/8"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <benefit.icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold">
              {benefit.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {benefit.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
