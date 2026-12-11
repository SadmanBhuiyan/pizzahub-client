import { Suspense } from "react";
import Link from "next/link";
import SignInForm from "@/components/auth/sign-in-form";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Sign In",
};

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-10 w-52" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
      }
    >
      <SignInForm />
      <p className="mt-6 text-center text-xs text-ink-soft">
        By signing in you agree to our{" "}
        <Link href="/" className="underline">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </Suspense>
  );
}
