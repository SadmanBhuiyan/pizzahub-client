"use client";

import { useEffect, useState } from "react";
import { getMenu } from "@/lib/api";
import Hero from "@/components/home/hero";
import MenuShowcase from "@/components/home/menu-showcase";
import PizzaCategories from "@/components/home/pizza-categories";
import PremiumStrip from "@/components/home/premium-strip";
import WhyChoose from "@/components/home/why-choose";
import HowItWorks from "@/components/home/how-it-works";
import VendorCta from "@/components/home/vendor-cta";
import Testimonials from "@/components/home/testimonials";

export default function HomePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getMenu({ limit: 40 })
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

  const premiumItems = items.filter((item) => item.isFeatured);

  return (
    <>
      <Hero />
      <MenuShowcase items={items} loading={loading} />
      <PizzaCategories />
      <PremiumStrip items={premiumItems} />
      <WhyChoose />
      <HowItWorks />
      <VendorCta />
      <Testimonials />
    </>
  );
}
