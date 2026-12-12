"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, Store, UserRound, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { validateEmail, validatePassword, requireFields } from "@/lib/validation";
import { roleHome, safeNextPath } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GoogleButton from "@/components/auth/google-button";

export default function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNextPath(searchParams.get("next"));
  const initialRole = searchParams.get("role") === "vendor" ? "vendor" : "customer";
  const { data: session, isPending } = authClient.useSession();

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already signed-in visitors skip the sign-up form.
  useEffect(() => {
    if (isPending || !session?.user) return;
    router.replace(next || roleHome(session.user.role));
  }, [isPending, session, next, router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const missing = requireFields({
      "Full name": name,
      Email: email,
      Password: password,
      ...(role === "vendor" ? { "Business name": businessName } : {}),
    });
    if (missing) return setError(missing);

    if (!validateEmail(email)) {
      return setError("Please enter a valid email address");
    }

    const passwordError = validatePassword(password);
    if (passwordError) return setError(passwordError);

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    if (!accepted) {
      return setError("Please accept the terms and conditions to continue");
    }

    setLoading(true);
    const { data, error: authError } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      ...(role === "vendor" ? { businessName: businessName.trim() } : {}),
    });
    setLoading(false);

    if (authError) {
      setError(authError.message || "We could not create your account.");
      return;
    }

    toast.success(
      role === "vendor"
        ? "Welcome to PizzaHub! Add your first menu item."
        : "Welcome to PizzaHub! Let's find you a pizza."
    );

    router.push(next || roleHome(data?.user?.role || role));
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Order in minutes as a customer, or bring your pizza shop online.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setRole("customer")}
          aria-pressed={role === "customer"}
          className={`flex items-start gap-3 rounded-2xl p-3 text-left ring-1 transition ${
            role === "customer"
              ? "bg-tomato-soft text-primary ring-primary"
              : "bg-surface text-ink-soft ring-border hover:text-ink"
          }`}
        >
          <UserRound className="mt-0.5 size-5 shrink-0" />
          <span>
            <span className="block text-sm font-bold">Customer</span>
            <span className="mt-0.5 block text-xs text-ink-soft">
              Order pizza near you
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setRole("vendor")}
          aria-pressed={role === "vendor"}
          className={`flex items-start gap-3 rounded-2xl p-3 text-left ring-1 transition ${
            role === "vendor"
              ? "bg-basil-soft text-basil ring-basil"
              : "bg-surface text-ink-soft ring-border hover:text-ink"
          }`}
        >
          <Store className="mt-0.5 size-5 shrink-0" />
          <span>
            <span className="block text-sm font-bold">Vendor</span>
            <span className="mt-0.5 block text-xs text-ink-soft">
              Sell your own pizzas
            </span>
          </span>
        </button>
      </div>

      <div className="mt-5 space-y-4">
        <GoogleButton label="Sign up with Google" />
        <p className="text-center text-xs text-ink-soft">
          Google sign up creates a customer account. Vendors should sign up with
          email.
        </p>

        <div className="flex items-center gap-3 text-xs text-ink-soft">
          <span className="h-px flex-1 bg-border" />
          or sign up with email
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
            <Label htmlFor="name" className="mb-1.5">
              Full name
            </Label>
            <Input
              id="name"
              autoComplete="name"
              placeholder="Sadman Amin"
              className="h-11"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          {role === "vendor" && (
            <div>
              <Label htmlFor="businessName" className="mb-1.5">
                Pizza shop name
              </Label>
              <Input
                id="businessName"
                placeholder="Slice Street Kitchen"
                className="h-11"
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
              />
            </div>
          )}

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

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="password" className="mb-1.5">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min. 6 characters"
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

            <div>
              <Label htmlFor="confirmPassword" className="mb-1.5">
                Confirm password
              </Label>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat password"
                className="h-11"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-sm text-ink-soft">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
            />
            <span>
              I agree to the PizzaHub terms of service and privacy policy.
            </span>
          </label>

          <Button
            type="submit"
            className="h-11 w-full text-base"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Creating account...
              </>
            ) : (
              <>
                <UserPlus /> Create {role === "vendor" ? "vendor" : "customer"} account
              </>
            )}
          </Button>
        </form>

        <p className="text-center text-sm text-ink-soft">
          Already have an account?{" "}
          <Link
            href={next ? `/sign-in?next=${encodeURIComponent(next)}` : "/sign-in"}
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
