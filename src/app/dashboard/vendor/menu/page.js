"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Crown, Pencil, PlusCircle, Trash2, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import {
  deleteMenuItem,
  getVendorMenu,
  setItemAvailability,
} from "@/lib/api";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { DashboardHeading, EmptyState, StatusBadge } from "@/components/dashboard/ui";
import ConfirmDialog from "@/components/dashboard/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";

export default function VendorMenuPage() {
  const { data: session } = authClient.useSession();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadItems = () => {
    setLoading(true);
    getVendorMenu()
      .then((data) => setItems(data.items || []))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleAvailability = async (item, nextValue) => {
    setBusyId(item._id);

    try {
      await setItemAvailability(item._id, nextValue);
      setItems((current) =>
        current.map((entry) =>
          entry._id === item._id ? { ...entry, isAvailable: nextValue } : entry
        )
      );
      toast.success(
        nextValue ? `${item.name} is available` : `${item.name} is unavailable`
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item) => {
    setBusyId(item._id);

    try {
      await deleteMenuItem(item._id);
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      toast.success(`${item.name} deleted`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const isFree = session?.user?.subscriptionPlan !== "premium";
  // Rejected items do not count towards the free plan limit, the server agrees.
  const activeCount = items.filter((item) => item.status !== "rejected").length;
  const atLimit = isFree && activeCount >= 3;

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Menu management"
        title="My menu items"
        description="Toggle availability, edit details or add a new pizza to your shop."
        action={
          <Link
            href="/dashboard/vendor/menu/new"
            className={buttonVariants({ className: atLimit ? "pointer-events-none opacity-50" : "" })}
            aria-disabled={atLimit}
          >
            <PlusCircle /> Add menu item
          </Link>
        }
      />

      {isFree && (
        <div className="flex flex-col gap-3 rounded-2xl bg-amber-soft p-4 text-sm text-[#8a5b00] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 font-medium">
            <Crown className="size-4" />
            Free plan: up to 3 active menu items. You are using {activeCount}.
          </p>
          <Link
            href="/dashboard/vendor/subscription"
            className={buttonVariants({ size: "sm" })}
          >
            Go Premium
          </Link>
        </div>
      )}

      {atLimit && (
        <p className="text-sm font-medium text-destructive">
          You have reached the free plan limit. Upgrade to Premium or delete an
          item before adding another.
        </p>
      )}

      {loading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="Your menu is empty"
          description="Add your first pizza so customers can start ordering."
          icon={UtensilsCrossed}
          action={
            <Link href="/dashboard/vendor/menu/new" className={buttonVariants({ size: "sm" })}>
              Add your first item
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-4 rounded-2xl bg-card p-4 ring-1 ring-foreground/8 sm:flex-row sm:items-center"
            >
              <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-24">
                <Image
                  src={item.image || FALLBACK_IMAGE}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-semibold">{item.name}</h2>
                  <StatusBadge status={item.status} />
                  {item.isFeatured && (
                    <Badge className="bg-amber-soft text-[#8a5b00]">
                      <Crown className="size-3" /> Featured
                    </Badge>
                  )}
                  {!item.isAvailable && (
                    <Badge variant="outline">Unavailable</Badge>
                  )}
                </div>
                <p className="mt-0.5 line-clamp-1 text-sm text-ink-soft">
                  {item.category}
                </p>
                <p className="mt-1 font-semibold text-primary">
                  {formatPrice(item.price)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <label className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
                  Available
                  <Switch
                    checked={item.isAvailable}
                    disabled={busyId === item._id}
                    onCheckedChange={(checked) => handleAvailability(item, checked)}
                  />
                </label>

                <div className="flex items-center gap-1">
                  <Link
                    href={`/dashboard/vendor/menu/${item._id}/edit`}
                    className={buttonVariants({ variant: "outline", size: "icon-sm" })}
                    aria-label={`Edit ${item.name}`}
                  >
                    <Pencil />
                  </Link>
                  <ConfirmDialog
                    trigger={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${item.name}`}
                        disabled={busyId === item._id}
                      >
                        <Trash2 className="text-destructive" />
                      </Button>
                    }
                    title={`Delete ${item.name}?`}
                    description="This cannot be undone. Customers will no longer see this item."
                    confirmLabel="Delete item"
                    onConfirm={() => handleDelete(item)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
