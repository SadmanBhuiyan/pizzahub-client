import Link from "next/link";
import { XCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Payment Cancelled",
};

export default function PaymentCancelPage() {
  return (
    <div className="page-shell flex min-h-[60vh] items-center justify-center py-12">
      <div className="w-full max-w-xl rounded-3xl bg-card p-8 text-center ring-1 ring-foreground/8 sm:p-10">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-tomato-soft text-destructive">
          <XCircle className="size-8" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold">Payment cancelled</h1>
        <p className="mt-2 text-sm text-ink-soft">
          No charge was made and your vendor account is still on the free plan.
          You can upgrade whenever you are ready.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <Link
            href="/dashboard/vendor/subscription"
            className={buttonVariants({ className: "h-11 px-5" })}
          >
            Try Premium again
          </Link>
          <Link
            href="/dashboard/vendor"
            className={buttonVariants({ variant: "outline", className: "h-11 px-5" })}
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
