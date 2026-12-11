"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  DollarSign,
  ListChecks,
  Receipt,
  Users,
} from "lucide-react";
import { getAdminOverview } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { DashboardHeading, EmptyState, Panel, StatCard } from "@/components/dashboard/ui";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getAdminOverview()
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

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Admin overview"
        title="Marketplace control room"
        description="Keep an eye on users, menu approvals, orders and subscription revenue."
        action={
          <Link href="/dashboard/admin/menu" className={buttonVariants()}>
            Review menu <ListChecks />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Customers" value={stats.customers || 0} icon={Users} tone="primary" hint={`${stats.vendors || 0} vendors`} />
        <StatCard label="Pending items" value={stats.pendingItems || 0} icon={ListChecks} tone="amber" hint="Waiting for approval" />
        <StatCard label="Total orders" value={stats.totalOrders || 0} icon={ClipboardList} tone="basil" hint={`${stats.pendingOrders || 0} pending`} />
        <StatCard label="Revenue" value={formatPrice((stats.orderRevenue || 0) + (stats.subscriptionRevenue || 0))} icon={DollarSign} tone="plain" hint="Orders + subscriptions" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel
          title="Recent orders"
          description="The latest activity across every kitchen."
          className="lg:col-span-2"
        >
          {data?.recentOrders?.length ? (
            <div className="space-y-2">
              {data.recentOrders.map((order) => (
                <div
                  key={order._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      {order.quantity} × {order.itemName}
                    </p>
                    <p className="truncate text-xs text-ink-soft">
                      {order.customerName} · {order.vendorName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(order.totalPrice)}</p>
                    <p className="text-xs capitalize text-ink-soft">{order.status}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No orders yet" icon={ClipboardList} />
          )}
        </Panel>

        <div className="space-y-4">
          <Panel title="Recent users" description="Newest accounts first.">
            {data?.recentUsers?.length ? (
              <div className="space-y-2 text-sm">
                {data.recentUsers.map((user) => (
                  <div key={user._id} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{user.name}</p>
                      <p className="truncate text-xs text-ink-soft">{user.email}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase text-ink-soft">
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="No users yet" icon={Users} />
            )}
          </Panel>

          <Panel title="Quick actions">
            <div className="space-y-2 text-sm font-semibold">
              <Link
                href="/dashboard/admin/users"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                Manage users <Users className="size-4 text-primary" />
              </Link>
              <Link
                href="/dashboard/admin/menu"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                Approve menu items <CheckCircle2 className="size-4 text-basil" />
              </Link>
              <Link
                href="/dashboard/admin/transactions"
                className="flex items-center justify-between rounded-xl bg-surface p-3 ring-1 ring-border hover:ring-primary/40"
              >
                View transactions <Receipt className="size-4 text-secondary" />
              </Link>
            </div>
          </Panel>

          <p className="text-xs text-ink-soft">
            Last checked {formatDate(new Date())}
          </p>
        </div>
      </div>
    </div>
  );
}
