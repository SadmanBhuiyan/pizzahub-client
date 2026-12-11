import { Suspense } from "react";
import PaymentSuccessCard from "@/components/payment/payment-success-card";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Payment Success",
};

export default function PaymentSuccessPage() {
  return (
    <div className="page-shell flex min-h-[60vh] items-center justify-center py-12">
      <div className="w-full max-w-xl">
        <Suspense
          fallback={
            <div className="rounded-3xl bg-card p-8 ring-1 ring-foreground/8">
              <Skeleton className="mx-auto size-16 rounded-full" />
              <Skeleton className="mx-auto mt-5 h-8 w-56" />
              <Skeleton className="mx-auto mt-3 h-4 w-72" />
              <Skeleton className="mx-auto mt-7 h-11 w-48" />
            </div>
          }
        >
          <PaymentSuccessCard />
        </Suspense>
      </div>
    </div>
  );
}
