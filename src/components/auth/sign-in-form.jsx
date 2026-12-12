"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { validateEmail, requireFields } from "@/lib/validation";
import { roleHome, safeNextPath } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GoogleButton from "@/components/auth/google-button";

export default function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNextPath(searchParams.get("next"));
  const { data: session, isPending } = authClient.useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Someone who is already signed in should never sit on the login form,
  // including when they navigate back to it.
  useEffect(() => {
    if (isPending || !session?.user) return;
    router.replace(next || roleHome(session.user.role));
  }, [isPending, session, next, router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const missing = requireFields({ Email: email, Password: password });
    if (missing) return setError(missing);

    if (!validateEmail(email)) {
      return setError("Please enter a valid email address");
    }

    setLoading(true);
    const { data, error: authError } = await authClient.signIn.email({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError(
        authError.message ||
          "We could not sign you in. Please check your email and password."
      );
      return;
    }

    toast.success("Welcome back to PizzaHub!");
    const destination = next || roleHome(data?.user?.role);
    router.push(destination);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Welcome back
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Sign in to order pizza, track deliveries and manage your favourites.
      </p>

      <div className="mt-7 space-y-4">
        <GoogleButton label="Sign in with Google" />

        <div className="flex items-center gap-3 text-xs text-ink-soft">
          <span className="h-px flex-1 bg-border" />
          or continue with email
          <span className="h-px flex-1 bg-border" />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/20 bg-tomato-soft px-3 py-2.5 text-sm font-medium text-destructive"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor="email" className="mb-1.5">
              Email address
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="password" className="mb-1.5">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your password"
                className="h-11 pr-10"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((value) => !value)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-soft hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="h-11 w-full text-base"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Signing in...
              </>
            ) : (
              <>
                <LogIn /> Sign in
              </>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-ink-soft">
          New to PizzaHub?{" "}
          <Link
            href={next ? `/sign-up?next=${encodeURIComponent(next)}` : "/sign-up"}
            className="font-semibold text-primary hover:underline"
          >
            Create an account
          </Link>
        </p>

        <p className="rounded-xl bg-surface-low px-3 py-2 text-center text-xs text-ink-soft">
          Vendors: use the account you registered with your pizza shop. Admins
          sign in with the credentials provided by PizzaHub.
        </p>
      </div>
    </div>
  );
}
