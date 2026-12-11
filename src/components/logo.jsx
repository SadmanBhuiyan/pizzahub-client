import Link from "next/link";
import { Pizza } from "lucide-react";

export default function Logo({ light = false, compact = false }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="PizzaHub home">
      <span className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <Pizza className="size-5" />
      </span>
      {!compact && (
        <span
          className={`font-display text-2xl font-bold tracking-tight ${
            light ? "text-white" : ""
          }`}
        >
          PizzaHub
        </span>
      )}
    </Link>
  );
}
