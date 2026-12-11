"use client";

import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function GlobalError({ error, reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-amber-soft text-[#8a5b00]">
        <TriangleAlert className="size-10" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold">
        Something burned in the oven
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        {error?.message || "An unexpected error happened while loading this page."}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>
          <RotateCcw /> Try again
        </Button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
