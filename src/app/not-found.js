import Link from "next/link";
import { Pizza } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-tomato-soft text-primary">
        <Pizza className="size-10" />
      </span>
      <p className="eyebrow mt-6 text-primary">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        This slice went missing
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The page you are looking for was eaten, moved or never existed. Let&apos;s
        get you back to the menu.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonVariants()}>
          Back to home
        </Link>
        <Link href="/menu" className={buttonVariants({ variant: "outline" })}>
          Browse the menu
        </Link>
      </div>
    </div>
  );
}
