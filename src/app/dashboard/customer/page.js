"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  ShoppingBag,
  Wallet,
  XCircle,
} from "lucide-react";
import { getCustomerOverview } from "@/lib/api";
import { DashboardHeading, EmptyState, Panel, StatCard } from "@/components/dashboard/ui";
import { DonutBreakdown } from "@/components/dashboard/charts";
import OrderRow from "@/components/dashboard/order-row";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function CustomerOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCustomerOverview()
      .then((result) => {
        if (active) setData(result);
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
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="We could not load your dashboard"
        description={error}
        icon={ShoppingBag}
        action={<Button onClick={() => window.location.reload()}>Try again</Button>}
      />
    );
  }

  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Customer overview"
        title="Your pizza HQ"
        description="Track your orders, revisit favourites and keep your wishlist warm."
        action={
          <Link href="/menu" className={buttonVariants()}>
            Order something <ArrowRight />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total orders" value={stats.totalOrders || 0} icon={ShoppingBag} tone="primary" />
        <StatCard label="Pending" value={stats.pending || 0} icon={Clock} tone="amber" hint="Waiting for the kitchen" />
        <StatCard label="Accepted" value={stats.accepted || 0} icon={CheckCircle2} tone="basil" />
        <StatCard label="Rejected" value={stats.rejected || 0} icon={XCircle} tone="plain" hint="Not accepted by the kitchen" />
        <StatCard label="Total spent" value={`$${(stats.totalSpent || 0).toFixed(2)}`} icon={Wallet} tone="plain" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel
          title="Recent orders"
          description="Your last few pizza moments."
          className="lg:col-span-2"
          action={
            <Link
              href="/dashboard/customer/orders"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View all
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
              description="Your first pizza is one click away."
              icon={ShoppingBag}
              action={<Link href="/menu" className={buttonVariants({ size: "sm" })}>Browse menu</Link>}
            />
          )}
        </Panel>

        <div className="space-y-4">
          <DonutBreakdown
            title="Order status"
            description="A quick look at how your orders ended up."
            data={[
              { name: "Pending", value: stats.pending || 0 },
              { name: "Accepted", value: stats.accepted || 0 },
              { name: "Rejected", value: stats.rejected || 0 },
              { name: "Cancelled", value: stats.cancelled || 0 },
            ]}
          />

          <Panel title="Quick links">
            <div className="space-y-2">
              <Link
                href="/dashboard/customer/wishlist"
                className="flex items-center justify-between rounded-xl bg-surface p-3 text-sm font-semibold ring-1 ring-border transition hover:ring-primary/40"
              >
                <span className="flex items-center gap-2">
                  <Heart className="size-4 text-primary" /> Wishlist
                </span>
                <span className="text-ink-soft">{stats.wishlist || 0} saved</span>
              </Link>
              <Link
                href="/menu"
                className="flex items-center justify-between rounded-xl bg-surface p-3 text-sm font-semibold ring-1 ring-border transition hover:ring-primary/40"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBag className="size-4 text-basil" /> Browse the menu
                </span>
                <ArrowRight className="size-4 text-ink-soft" />
              </Link>
              <Link
                href="/dashboard/profile"
                className="flex items-center justify-between rounded-xl bg-surface p-3 text-sm font-semibold ring-1 ring-border transition hover:ring-primary/40"
              >
                <span className="flex items-center gap-2">
                  <Clock className="size-4 text-secondary" /> Profile settings
                </span>
                <ArrowRight className="size-4 text-ink-soft" />
              </Link>
            </div>
          </Panel>

          <div className="rounded-2xl bg-[#1e1e1e] p-5 text-white">
            <p className="eyebrow text-secondary">Did you know?</p>
            <p className="mt-2 font-display text-xl font-semibold">
              Save pizzas now, order them later.
            </p>
            <p className="mt-1 text-sm text-white/60">
              Tap the heart on any pizza to keep it in your wishlist.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
