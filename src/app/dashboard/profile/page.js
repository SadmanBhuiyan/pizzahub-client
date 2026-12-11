"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { updateProfile } from "@/lib/api";
import { formatDate, initials } from "@/lib/format";
import { roleLabel } from "@/lib/roles";
import { DashboardHeading, Panel } from "@/components/dashboard/ui";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileSettingsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setBusinessName(user.businessName || "");
    setImage(user.image || "");
  }, [user?.id]);

  if (isPending || !user) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      return setError("Name must be at least 2 characters");
    }

    setLoading(true);

    try {
      await updateProfile({
        name,
        ...(user.role === "vendor" ? { businessName } : {}),
        image,
      });

      // Keep the Better Auth session in sync with the profile we just saved.
      await authClient.updateUser({
        name,
        image,
        ...(user.role === "vendor" ? { businessName } : {}),
      });

      toast.success("Profile updated");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Settings"
        title="Profile settings"
        description="Keep your details fresh so orders and deliveries find you."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Your account" description="Read-only account information.">
          <div className="flex flex-col items-center text-center">
            <Avatar className="size-20">
              <AvatarImage src={image || user.image || ""} alt={name} />
              <AvatarFallback className="bg-basil-soft text-xl text-basil">
                {initials(name)}
              </AvatarFallback>
            </Avatar>
            <p className="mt-3 font-display text-xl font-semibold">{user.name}</p>
            <p className="text-sm text-ink-soft">{user.email}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Badge className="bg-tomato-soft text-primary">
                {roleLabel(user.role)}
              </Badge>
              {user.role === "vendor" && (
                <Badge
                  className={
                    user.subscriptionPlan === "premium"
                      ? "bg-amber-soft text-[#8a5b00]"
                      : "bg-muted text-ink-soft"
                  }
                >
                  {user.subscriptionPlan === "premium" ? "Premium plan" : "Free plan"}
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-ink-soft">
            <div className="flex justify-between">
              <span>Member since</span>
              <span className="font-semibold text-ink">{formatDate(user.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span>Email status</span>
              <span className="flex items-center gap-1 font-semibold text-basil">
                <ShieldCheck className="size-3.5" />
                {user.emailVerified ? "Verified" : "Unverified"}
              </span>
            </div>
            {user.role === "vendor" && (
              <div className="flex justify-between">
                <span>Plan renews</span>
                <span className="font-semibold text-ink">
                  {formatDate(user.subscriptionExpiresAt)}
                </span>
              </div>
            )}
          </div>
        </Panel>

        <Panel
          title="Edit profile"
          description="This information appears on your orders and reviews."
          className="lg:col-span-2"
        >
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-destructive/20 bg-tomato-soft px-3 py-2.5 text-sm font-medium text-destructive"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="mb-1.5">
                Full name
              </Label>
              <Input
                id="name"
                className="h-11"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            {user.role === "vendor" && (
              <div>
                <Label htmlFor="businessName" className="mb-1.5">
                  Pizza shop name
                </Label>
                <Input
                  id="businessName"
                  className="h-11"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                />
                <p className="mt-1 text-xs text-ink-soft">
                  This is the name customers see on your menu items.
                </p>
              </div>
            )}

            <div>
              <Label htmlFor="email" className="mb-1.5">
                Email address
              </Label>
              <Input id="email" value={user.email} className="h-11" disabled />
              <p className="mt-1 text-xs text-ink-soft">
                Email changes are managed by Better Auth and are disabled here.
              </p>
            </div>

            <div>
              <Label htmlFor="image" className="mb-1.5">
                Profile image URL
              </Label>
              <Input
                id="image"
                placeholder="https://..."
                className="h-11"
                value={image}
                onChange={(event) => setImage(event.target.value)}
              />
            </div>

            <Button type="submit" className="h-11 px-5" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save /> Save changes
                </>
              )}
            </Button>
          </form>
        </Panel>
      </div>
    </div>
  );
}
