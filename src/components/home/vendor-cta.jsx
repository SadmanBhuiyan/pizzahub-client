import Link from "next/link";
import { BadgeCheck, Crown, Store } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function VendorCta() {
  return (
    <section className="page-shell py-6">
      <div className="grid overflow-hidden rounded-[2rem] bg-card ring-1 ring-foreground/8 lg:grid-cols-2">
        <div className="p-8 sm:p-12">
          <p className="eyebrow text-basil">For pizza makers</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Run a pizza shop? Bring it to PizzaHub.
          </h2>
          <p className="mt-3 max-w-md text-ink-soft">
            List your menu, manage orders and grow your customer base. Start on
            the free plan with up to three active items, then upgrade when
            you&apos;re ready.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-basil" />
              Free plan with 3 active menu items
            </li>
            <li className="flex items-center gap-2">
              <Crown className="size-4 text-secondary" />
              Premium plan: unlimited items and homepage feature
            </li>
            <li className="flex items-center gap-2">
              <Store className="size-4 text-primary" />
              Simple order dashboard for your kitchen
            </li>
          </ul>

          <Link
            href="/sign-up?role=vendor"
            className={buttonVariants({ size: "lg", className: "mt-8 h-11 px-6" })}
          >
            Join as a vendor
          </Link>
        </div>

        <div className="relative hidden min-h-80 bg-primary/10 lg:block">
          <div className="absolute inset-0 flex flex-col justify-center gap-4 p-10">
            <div className="w-64 rounded-2xl bg-card p-4 shadow-lg">
              <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
                Today&apos;s orders
              </p>
              <p className="mt-1 font-display text-3xl font-bold">24</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-3/4 rounded-full bg-basil" />
              </div>
            </div>
            <div className="ml-16 w-64 rounded-2xl bg-card p-4 shadow-lg">
              <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
                This month
              </p>
              <p className="mt-1 font-display text-3xl font-bold">$4,820</p>
              <p className="mt-1 text-xs font-semibold text-basil">+18% growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
