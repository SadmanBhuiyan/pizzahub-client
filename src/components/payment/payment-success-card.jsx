"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BadgeCheck, Crown, Loader2, XCircle } from "lucide-react";
import { getPaymentStatus } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { Button, buttonVariants } from "@/components/ui/button";

export default function PaymentSuccessCard() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setError("No payment session was found in the link.");
      setChecking(false);
      return;
    }

    let active = true;
    let timer;

    const check = async () => {
      try {
        const data = await getPaymentStatus(sessionId);
        if (!active) return;
        setStatus(data);
        setChecking(false);

        // Stripe webhooks can take a few seconds, so check again shortly.
        if (data.plan !== "premium" && attempts < 5) {
          timer = setTimeout(() => setAttempts((value) => value + 1), 3000);
        }
      } catch (requestError) {
        if (!active) return;
        setError(requestError.message);
        setChecking(false);
      }
    };

    check();

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [sessionId, attempts, refreshKey]);

  const premium = status?.plan === "premium";

  return (
    <div className="rounded-3xl bg-card p-8 text-center ring-1 ring-foreground/8 sm:p-10">
      <span
        className={`mx-auto flex size-16 items-center justify-center rounded-full ${
          premium ? "bg-basil-soft text-basil" : "bg-amber-soft text-[#8a5b00]"
        }`}
      >
        {premium ? <BadgeCheck className="size-8" /> : <Crown className="size-8" />}
      </span>

      <h1 className="mt-5 font-display text-3xl font-bold">
        {premium ? "Premium is active!" : "Payment received"}
      </h1>

      {checking || (!premium && !error && attempts < 5) ? (
        <p className="mt-2 flex items-center justify-center gap-2 text-sm text-ink-soft">
          <Loader2 className="size-4 animate-spin" /> Waiting for Stripe to
          confirm your subscription...
        </p>
      ) : premium ? (
        <p className="mt-2 text-sm text-ink-soft">
          Unlimited menu items, a premium badge and homepage featuring are now
          unlocked for your kitchen.
          {status?.expiresAt && (
            <>
              {" "}
              Your plan renews on {formatDate(status.expiresAt)}.
            </>
          )}
        </p>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          Your payment went through. The webhook may still be processing — refresh
          in a moment or check your subscription page.
        </p>
      )}

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-tomato-soft p-3 text-left text-sm text-destructive">
          <XCircle className="mt-0.5 size-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
        <Link
          href="/dashboard/vendor/subscription"
          className={buttonVariants({ className: "h-11 px-5" })}
        >
          View subscription
        </Link>
        <Link
          href="/dashboard/vendor"
          className={buttonVariants({ variant: "outline", className: "h-11 px-5" })}
        >
          Back to dashboard
        </Link>
      </div>

      <Button
        variant="link"
        className="mt-2"
        onClick={() => {
          setAttempts(0);
          setRefreshKey((value) => value + 1);
          setChecking(true);
          setError("");
        }}
      >
        Refresh payment status
      </Button>
    </div>
  );
}
