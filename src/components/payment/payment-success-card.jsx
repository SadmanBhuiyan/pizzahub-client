"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BadgeCheck, Crown, Loader2, XCircle } from "lucide-react";
import { getPaymentStatus } from "@/lib/api";
import { checkoutVerify } from "@/lib/payment";
import { formatDate, formatPrice } from "@/lib/format";
import { Button, buttonVariants } from "@/components/ui/button";

function DetailRow({ label, value, mono = false }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border py-1.5 last:border-0">
      <dt className="shrink-0 text-ink-soft">{label}</dt>
      <dd
        className={`text-right font-semibold ${
          mono ? "font-mono text-[10px] break-all" : ""
        }`}
      >
        {value || "—"}
      </dd>
    </div>
  );
}

export default function PaymentSuccessCard() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState(null);
  const [verification, setVerification] = useState(null);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!sessionId) return;

    let active = true;
    let timer;

    const check = async () => {
      try {
        // Verify the session on the server and record the payment.
        const verified = await checkoutVerify(sessionId);
        if (!active) return;
        setVerification(verified);

        const data = await getPaymentStatus(sessionId);
        if (!active) return;
        setStatus(data);
        setChecking(false);

        // A session that is still open or already expired can never become a
        // paid one from this page, so stop polling and show the final result.
        const abandoned =
          verified?.success === false &&
          (verified.status === "open" || verified.status === "expired");

        // Stripe webhooks can take a few seconds, so check again shortly.
        if (!abandoned && data.plan !== "premium" && attempts < 5) {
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

  const details = verification || status;
  const missingSession = !sessionId;
  const premium = status?.plan === "premium" || verification?.plan === "premium";
  const paid = verification?.success === true;
  const abandoned =
    verification?.success === false &&
    (verification.status === "open" || verification.status === "expired");
  const waiting =
    !missingSession &&
    !abandoned &&
    (checking || (!premium && !error && attempts < 5));

  return (
    <div className="rounded-3xl bg-card p-8 text-center ring-1 ring-foreground/8 sm:p-10">
      <span
        className={`mx-auto flex size-16 items-center justify-center rounded-full ${
          premium
            ? "bg-basil-soft text-basil"
            : paid
              ? "bg-amber-soft text-[#8a5b00]"
              : "bg-tomato-soft text-destructive"
        }`}
      >
        {premium ? (
          <BadgeCheck className="size-8" />
        ) : paid ? (
          <Crown className="size-8" />
        ) : (
          <XCircle className="size-8" />
        )}
      </span>

      <h1 className="mt-5 font-display text-3xl font-bold">
        {premium
          ? "Premium is active!"
          : paid
            ? "Payment received"
            : waiting
              ? "Verifying your payment"
              : "Payment not completed"}
      </h1>

      {waiting ? (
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
      ) : paid ? (
        <p className="mt-2 text-sm text-ink-soft">
          Your payment was confirmed. The webhook may still be processing —
          refresh in a moment or check your subscription page.
        </p>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          {missingSession
            ? "No payment session was found in the link. Head back to your subscription page to start the upgrade."
            : "We could not find a completed payment for this session. Head back to your subscription page to try again."}
        </p>
      )}

      {details && (
        <dl className="mt-6 rounded-2xl bg-surface p-4 text-left text-xs">
          <DetailRow label="Payment status" value={details.payment_status} />
          <DetailRow label="Session status" value={details.status} />
          <DetailRow
            label="Customer email"
            value={details.customer_email}
          />
          <DetailRow
            label="Payment intent"
            value={details.payment_intent}
            mono
          />
          <DetailRow
            label="Metadata"
            value={
              details.metadata
                ? JSON.stringify(details.metadata)
                : undefined
            }
            mono
          />
          {details.amount > 0 && (
            <DetailRow
              label="Amount"
              value={formatPrice(details.amount)}
            />
          )}
        </dl>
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

      {!missingSession && (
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
      )}
    </div>
  );
}
