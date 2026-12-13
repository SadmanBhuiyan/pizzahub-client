"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { cancelOrder, getCustomerOrders } from "@/lib/api";
import { DashboardHeading, EmptyState } from "@/components/dashboard/ui";
import ConfirmDialog from "@/components/dashboard/confirm-dialog";
import OrderRow from "@/components/dashboard/order-row";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const filters = ["All", "pending", "accepted", "rejected", "cancelled"];

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [cancelling, setCancelling] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    getCustomerOrders()
      .then((data) => setOrders(data.orders || []))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? orders
        : orders.filter((order) => order.status === filter),
    [orders, filter]
  );

  const handleCancel = async (order) => {
    setCancelling(order._id);

    try {
      await cancelOrder(order._id);
      toast.success("Order cancelled");
      setOrders((current) =>
        current.map((entry) =>
          entry._id === order._id ? { ...entry, status: "cancelled" } : entry
        )
      );
    } catch (requestError) {
      toast.error(requestError.message);
    } finally {
      setCancelling(null);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="My orders"
        title="Every slice, tracked"
        description="Each cart item becomes its own order so every kitchen can accept or reject it."
        action={
          <Link href="/menu" className={buttonVariants()}>
            Order more pizza
          </Link>
        }
      />

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => setFilter(entry)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
              filter === entry
                ? "bg-primary text-primary-foreground"
                : "bg-card text-ink-soft ring-1 ring-border hover:text-ink"
            }`}
          >
            {entry}
            <span className="ml-1.5 text-xs opacity-70">
              {entry === "All"
                ? orders.length
                : orders.filter((order) => order.status === entry).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <EmptyState
          title="We could not load your orders"
          description={error}
          icon={ShoppingBag}
          action={<Button onClick={loadOrders}>Try again</Button>}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={filter === "All" ? "No orders yet" : `No ${filter} orders`}
          description="When you place an order it will show up here with live status."
          icon={ShoppingBag}
          action={<Link href="/menu" className={buttonVariants({ size: "sm" })}>Browse menu</Link>}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <OrderRow key={order._id} order={order}>
              {order.status === "pending" && (
                <ConfirmDialog
                  trigger={
                    <Button
                      variant="outline"
                      size="xs"
                      disabled={cancelling === order._id}
                    >
                      {cancelling === order._id ? "Cancelling..." : "Cancel"}
                    </Button>
                  }
                  title="Cancel this order?"
                  description={`Your order for ${order.itemName} will be cancelled. This cannot be undone, but you can place a new order.`}
                  confirmLabel="Cancel order"
                  cancelLabel="Keep order"
                  onConfirm={() => handleCancel(order)}
                />
              )}
            </OrderRow>
          ))}
        </div>
      )}
    </div>
  );
}
