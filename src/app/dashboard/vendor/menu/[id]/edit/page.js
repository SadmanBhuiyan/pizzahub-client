"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getVendorItem } from "@/lib/api";
import { DashboardHeading, EmptyState } from "@/components/dashboard/ui";
import MenuItemForm from "@/components/dashboard/menu-item-form";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UtensilsCrossed } from "lucide-react";

export default function EditMenuItemPage() {
  const params = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getVendorItem(params.id)
      .then((data) => {
        if (active) setItem(data.item);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [params.id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <EmptyState
        title="Menu item not found"
        description={error || "This item may have been deleted."}
        icon={UtensilsCrossed}
        action={
          <Link href="/dashboard/vendor/menu" className={buttonVariants({ size: "sm" })}>
            Back to my menu
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Menu management"
        title={`Edit ${item.name}`}
        description="Changes are saved to your live menu immediately."
      />
      <MenuItemForm mode="edit" initial={item} />
    </div>
  );
}
