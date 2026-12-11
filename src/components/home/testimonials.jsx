import { Quote } from "lucide-react";
import Rating from "@/components/menu/rating";

const reviews = [
  {
    name: "Nadia R.",
    role: "Pizza lover, Dhanmondi",
    text: "The customizer is so easy to use and the pizza arrived hot. My go-to Friday night order.",
  },
  {
    name: "Farhan K.",
    role: "Customer, Gulshan",
    text: "I can see exactly which local shop I'm supporting. The tracking updates are a nice touch.",
  },
  {
    name: "Mim A.",
    role: "Customer, Banani",
    text: "Ordered a veggie supreme with extra olives. Ten out of ten, already planning the next one.",
  },
];

export default function Testimonials() {
  return (
    <section className="page-shell py-16 lg:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-primary">Word on the street</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Loved by local eaters
          </h2>
        </div>
        <Rating value={4.9} count={2400} className="text-sm" />
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <figure
            key={review.name}
            className="flex flex-col rounded-3xl bg-card p-6 ring-1 ring-foreground/8"
          >
            <Quote className="size-6 text-secondary" />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
              &ldquo;{review.text}&rdquo;
            </blockquote>
            <figcaption className="mt-5 border-t border-border pt-4">
              <p className="font-semibold">{review.name}</p>
              <p className="text-xs text-ink-soft">{review.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
