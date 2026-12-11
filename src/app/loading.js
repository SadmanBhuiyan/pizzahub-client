import { Loader2, Pizza } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center gap-3 py-20">
      <span className="relative flex size-14 items-center justify-center rounded-full bg-tomato-soft text-primary">
        <Pizza className="size-7" />
      </span>
      <p className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
        <Loader2 className="size-4 animate-spin" /> Warming up the oven...
      </p>
    </div>
  );
}
