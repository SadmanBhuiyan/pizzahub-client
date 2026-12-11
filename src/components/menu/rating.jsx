import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function Rating({ value = 0, count = 0, className = "" }) {
  const rating = Number(value) || 0;

  if (!count) {
    return (
      <span className={`text-xs font-semibold text-basil ${className}`}>
        New on PizzaHub
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 text-xs ${className}`}>
      <span className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`size-3.5 ${
              star <= Math.round(rating)
                ? "fill-secondary text-secondary"
                : "text-border"
            }`}
          />
        ))}
      </span>
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {count > 0 && <span className="text-ink-soft">({count})</span>}
    </span>
  );
}

export function VegetarianBadge({ show = true }) {
  if (!show) return null;
  return (
    <Badge className="border-basil/20 bg-basil-soft font-semibold text-basil">
      <span className="size-1.5 rounded-full bg-basil" />
      Veg
    </Badge>
  );
}
