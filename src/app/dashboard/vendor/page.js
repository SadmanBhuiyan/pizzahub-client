"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Crown,
  DollarSign,
  PlusCircle,
  UtensilsCrossed,
} from "lucide-react";
import { getVendorOverview } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { DashboardHeading, EmptyState, Panel, StatCard } from "@/components/dashboard/ui";
import { BarBreakdown, DonutBreakdown } from "@/components/dashboard/charts";
import OrderRow from "@/components/dashboard/order-row";
import { buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

export default function VendorOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getVendorOverview()
      .then((result) => {
        if (active) setData(result);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  const stats = data?.stats || {};
  const plan = data?.plan || "free";
  const itemUsage = Math.min(((stats.totalItems || 0) / 3) * 100, 100);

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Vendor overview"
        title="Kitchen at a glance"
        description="See how your menu and orders are doing today."
        action={
          <Link href="/dashboard/vendor/menu/new" className={buttonVariants()}>
            <PlusCircle /> Add menu item
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Menu items" value={stats.totalItems || 0} icon={UtensilsCrossed} tone="primary" hint={`${stats.activeItems || 0} active right now`} />
        <StatCard label="Pending orders" value={stats.pendingOrders || 0} icon={ClipboardList} tone="amber" hint="Waiting for your decision" />
        <StatCard label="Accepted orders" value={stats.acceptedOrders || 0} icon={CheckCircle2} tone="basil" />
        <StatCard label="Revenue" value={`$${(stats.totalRevenue || 0).toFixed(2)}`} icon={DollarSign} tone="plain" hint="From accepted orders" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <BarBreakdown
          title="Orders by status"
          description="Track how customers respond to your kitchen."
          data={[
            { name: "Pending", value: stats.pendingOrders || 0 },
            { name: "Accepted", value: stats.acceptedOrders || 0 },
            { name: "Rejected", value: stats.rejectedOrders || 0 },
          ]}
        />
        <DonutBreakdown
          title="Menu health"
          description="How your menu items are distributed."
          data={[
            { name: "Active", value: stats.activeItems || 0 },
            { name: "Pending", value: stats.pendingItems || 0 },
            {
              name: "Other",
              value: Math.max(
                (stats.totalItems || 0) -
                  (stats.activeItems || 0) -
                  (stats.pendingItems || 0),
                0
              ),
            },
          ]}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel
          title="Latest orders"
          description="Fresh orders from your customers."
          className="lg:col-span-2"
          action={
            <Link
              href="/dashboard/vendor/orders"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Manage orders
            </Link>
          }
        >
          {data?.recentOrders?.length ? (
            <div className="space-y-3">
              {data.recentOrders.map((order) => (
                <OrderRow key={order._id} order={order} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No orders yet"
              description="Once customers order your pizzas they will appear here."
              icon={ClipboardList}
            />
          )}
        </Panel>

        <div className="space-y-4">
          <div className="rounded-2xl bg-[#1e1e1e] p-5 text-white">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-secondary">Your plan</p>
              <Crown className={`size-5 ${plan === "premium" ? "text-secondary" : "text-white/40"}`} />
            </div>
            <p className="mt-2 font-display text-2xl font-semibold capitalize">
              {plan} plan
            </p>
            {plan === "premium" ? (
              <p className="mt-1 text-sm text-white/60">
                Unlimited menu items and homepage featuring.
                {data?.subscriptionExpiresAt &&
                  ` Renews ${formatDate(data.subscriptionExpiresAt)}.`}
              </p>
            ) : (
              <>
                <p className="mt-1 text-sm text-white/60">
                  Free plan includes up to 3 active menu items.
                </p>
                <Progress value={itemUsage} className="mt-4 h-2" />
                <p className="mt-1 text-xs text-white/50">
                  {stats.totalItems || 0} of 3 items used
                </p>
                <Link
                  href="/dashboard/vendor/subscription"
                  className={buttonVariants({
                    className: "mt-4 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90",
                  })}
                >
                  Upgrade to Premium
                </Link>
              </>
            )}
          </div>

          <Panel title="Quick actions">
            <div className="space-y-2 text-sm font-semibold">
              <Link
                href="/dashboard/vendor/menu/new"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                <span>Add a new pizza</span>
                <PlusCircle className="size-4 text-primary" />
              </Link>
              <Link
                href="/dashboard/vendor/menu"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                <span>Edit my menu</span>
                <UtensilsCrossed className="size-4 text-basil" />
              </Link>
              <Link
                href="/dashboard/vendor/orders"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                <span>Review orders</span>
                <ClipboardList className="size-4 text-secondary" />
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
