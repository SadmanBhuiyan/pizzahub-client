"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Crown, ListChecks, Search, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import {
  deleteAdminMenuItem,
  getAdminMenu,
  setMenuStatus,
} from "@/lib/api";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { DashboardHeading, EmptyState, StatusBadge } from "@/components/dashboard/ui";
import ConfirmDialog from "@/components/dashboard/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

const statuses = ["All", "pending", "approved", "rejected", "inactive"];

export default function AdminMenuPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadItems = (filter = status, term = search) => {
    setLoading(true);
    getAdminMenu({ status: filter, search: term })
      .then((data) => setItems(data.items || []))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const timer = setTimeout(() => loadItems(status, search), 250);
    return () => clearTimeout(timer);
  }, [status, search]);

  const handleStatus = async (item, nextStatus) => {
    setBusyId(item._id);

    try {
      const data = await setMenuStatus(item._id, nextStatus);
      toast.success(data.message);
      setItems((current) =>
        current.map((entry) =>
          entry._id === item._id
            ? {
                ...entry,
                status: nextStatus,
                isFeatured:
                  nextStatus === "approved" ? entry.isFeatured : false,
              }
            : entry
        )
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
      await deleteAdminMenuItem(item._id);
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      toast.success(`${item.name} deleted`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Manage menu"
        title="Menu approvals"
        description="Approve new pizzas before they go live, or remove items that break the rules."
        action={
          <Button variant="outline" onClick={() => loadItems()}>
            Refresh
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/8 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by pizza or vendor..."
            className="h-10 bg-surface pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {statuses.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setStatus(entry)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold capitalize transition ${
                status === entry
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-ink-soft ring-1 ring-border"
              }`}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title={`No ${status === "All" ? "" : status} items`}
          description="Nothing needs your attention in this filter right now."
          icon={ListChecks}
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
                </div>
                <p className="text-xs text-ink-soft">
                  {item.category} · {item.vendorName}
                </p>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {formatPrice(item.price)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                {item.status !== "approved" && (
                  <Button
                    size="xs"
                    disabled={busyId === item._id}
                    onClick={() => handleStatus(item, "approved")}
                  >
                    <Check /> Approve
                  </Button>
                )}
                {item.status !== "rejected" && (
                  <Button
                    variant="outline"
                    size="xs"
                    disabled={busyId === item._id}
                    onClick={() => handleStatus(item, "rejected")}
                  >
                    <X /> Reject
                  </Button>
                )}
                {item.status === "approved" && (
                  <Button
                    variant="outline"
                    size="xs"
                    disabled={busyId === item._id}
                    onClick={() => handleStatus(item, "inactive")}
                  >
                    Set inactive
                  </Button>
                )}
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
                  description="This removes the item permanently. Vendors can resubmit it later if needed."
                  confirmLabel="Delete item"
                  onConfirm={() => handleDelete(item)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
