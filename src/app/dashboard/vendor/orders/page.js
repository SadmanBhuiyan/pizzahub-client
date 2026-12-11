"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ClipboardList, X } from "lucide-react";
import { toast } from "sonner";
import { acceptOrder, getVendorOrders, rejectOrder } from "@/lib/api";
import { DashboardHeading, EmptyState } from "@/components/dashboard/ui";
import OrderRow from "@/components/dashboard/order-row";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const filters = ["All", "pending", "accepted", "rejected", "cancelled"];

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [busyId, setBusyId] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    getVendorOrders()
      .then((data) => setOrders(data.orders || []))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? orders : orders.filter((order) => order.status === filter)),
    [orders, filter]
  );

  const handleAction = async (order, action) => {
    setBusyId(order._id);

    try {
      if (action === "accept") {
        await acceptOrder(order._id);
        toast.success(`Order for ${order.customerName} accepted`);
      } else {
        await rejectOrder(order._id);
        toast.success(`Order for ${order.customerName} rejected`);
      }

      setOrders((current) =>
        current.map((entry) =>
          entry._id === order._id
            ? { ...entry, status: action === "accept" ? "accepted" : "rejected" }
            : entry
        )
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeading
        eyebrow="Customer orders"
        title="Orders for your kitchen"
        description="Accept orders you can fulfil, reject the ones you cannot. Each cart item is a separate order."
        action={
          <Button variant="outline" onClick={loadOrders}>
            Refresh orders
          </Button>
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
      ) : filtered.length === 0 ? (
        <EmptyState
          title={filter === "All" ? "No orders yet" : `No ${filter} orders`}
          description="Orders from customers will appear here with delivery details."
          icon={ClipboardList}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <OrderRow key={order._id} order={order}>
              {order.status === "pending" && (
                <>
                  <Button
                    size="xs"
                    disabled={busyId === order._id}
                    onClick={() => handleAction(order, "accept")}
                  >
                    <Check /> Accept
                  </Button>
                  <Button
                    variant="outline"
                    size="xs"
                    disabled={busyId === order._id}
                    onClick={() => handleAction(order, "reject")}
                  >
                    <X /> Reject
                  </Button>
                </>
              )}
            </OrderRow>
          ))}
        </div>
      )}
    </div>
  );
}
