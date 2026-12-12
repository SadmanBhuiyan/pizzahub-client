"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Check,
  Crown,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { createCheckoutSession, getVendorOverview } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { DashboardHeading, Panel } from "@/components/dashboard/ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const freeFeatures = [
  "Up to 3 active menu items",
  "Unlimited customer orders",
  "Order accept / reject tools",
  "Standard menu placement",
];

const premiumFeatures = [
  "Unlimited menu items",
  "Premium badge on every item",
  "Featured spot on the home page",
  "Priority placement in the menu",
  "Everything in the free plan",
];

export default function SubscriptionPage() {
  const { data: session } = authClient.useSession();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    getVendorOverview()
      .then(setData)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  const plan = data?.plan || session?.user?.subscriptionPlan || "free";
  const premium = plan === "premium";

  const handleUpgrade = async () => {
    setStarting(true);

    try {
      const result = await createCheckoutSession();

      if (result.url) {
        window.location.href = result.url;
        return;
      }

      toast.error("Stripe did not return a checkout link.");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-96 rounded-2xl" />
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Subscription"
        title="Grow with Premium"
        description="Upgrade your kitchen to unlimited menu items and a featured spot on the PizzaHub home page."
        action={
          premium ? (
            <Badge className="bg-basil-soft px-3 py-1 text-basil">
              <BadgeCheck className="size-4" /> Premium active
            </Badge>
          ) : (
            <Badge className="bg-muted px-3 py-1 text-ink-soft">Free plan</Badge>
          )
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl bg-card p-6 ring-1 ring-foreground/8">
          <p className="eyebrow text-ink-soft">Free</p>
          <p className="mt-2 font-display text-4xl font-bold">$0</p>
          <p className="text-sm text-ink-soft">forever</p>

          <ul className="mt-6 space-y-3 text-sm">
            {freeFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-basil" />
                {feature}
              </li>
            ))}
          </ul>

          <Button variant="outline" className="mt-6 h-11 w-full" disabled>
            {premium ? "Included in Premium" : "Your current plan"}
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-[#1e1e1e] p-6 text-white ring-1 ring-secondary/30">
          <div className="pointer-events-none absolute -top-16 right-0 size-56 rounded-full bg-secondary/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-secondary">Premium</p>
              <Badge className="border-secondary/30 bg-secondary/15 text-secondary">
                <Crown className="size-3" /> Best value
              </Badge>
            </div>
            <p className="mt-2 font-display text-4xl font-bold">
              $19.99
              <span className="text-lg font-medium text-white/60"> /month</span>
            </p>
            <p className="text-sm text-white/60">Cancel anytime</p>

            <ul className="mt-6 space-y-3 text-sm">
              {premiumFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-secondary" />
                  {feature}
                </li>
              ))}
            </ul>

            {premium ? (
              <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold text-secondary">
                  <BadgeCheck className="size-4" /> Premium is active
                </p>
                <p className="mt-1 text-white/70">
                  {data?.subscriptionExpiresAt
                    ? `Your plan renews on ${formatDate(data.subscriptionExpiresAt)}.`
                    : "Your subscription is active."}
                </p>
              </div>
            ) : (
              <Button
                className="mt-6 h-11 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                disabled={starting}
                onClick={handleUpgrade}
              >
                {starting ? (
                  <>
                    <Loader2 className="animate-spin" /> Opening Stripe...
                  </>
                ) : (
                  <>
                    <Crown /> Upgrade to Premium
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel
          title="How upgrading works"
          description="Simple, secure and handled by Stripe."
        >
          <ol className="space-y-3 text-sm">
            <li className="flex gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                1
              </span>
              Click upgrade and pay securely on Stripe.
            </li>
            <li className="flex gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                2
              </span>
              Stripe confirms the payment and our server verifies the session.
            </li>
            <li className="flex gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                3
              </span>
              Premium unlocks instantly — no manual approval needed.
            </li>
          </ol>
        </Panel>

        <Panel
          title="Secure payments"
          description="PizzaHub never stores your card details."
        >
          <div className="flex items-start gap-3 rounded-xl bg-basil-soft p-4 text-basil">
            <ShieldCheck className="mt-0.5 size-5 shrink-0" />
            <p className="text-sm">
              Payments are processed by Stripe. Your subscription unlocks only
              after our server verifies the completed payment with Stripe.
            </p>
          </div>
          <p className="mt-4 text-xs text-ink-soft">
            Questions about billing?{" "}
            <Link href="/" className="font-semibold text-primary hover:underline">
              Contact PizzaHub support
            </Link>
            .
          </p>
        </Panel>
      </div>
    </div>
  );
}
