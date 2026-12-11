import { CalendarCheck, ChefHat, SlidersHorizontal } from "lucide-react";

const steps = [
  {
    icon: ChefHat,
    title: "Pick your pizza",
    text: "Browse fresh pies from every local kitchen and pick the one that makes you hungry.",
  },
  {
    icon: SlidersHorizontal,
    title: "Make it yours",
    text: "Choose a size, crust and the toppings you love. Watch the price update as you go.",
  },
  {
    icon: CalendarCheck,
    title: "Track it to your door",
    text: "Set a delivery date and address, then follow your order from pending to accepted.",
  },
];

export default function HowItWorks() {
  return (
    <section className="page-shell py-16 lg:py-20">
      <div className="text-center">
        <p className="eyebrow text-primary">Simple by design</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
          Three steps to a great slice
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative rounded-3xl bg-card p-6 ring-1 ring-foreground/8"
          >
            <span className="absolute top-5 right-5 font-display text-4xl font-bold text-muted">
              0{index + 1}
            </span>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <step.icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
