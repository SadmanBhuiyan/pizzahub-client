"use client";

import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/dashboard/ui";

export default function OrderRow({ order, children }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
          <Image
            src={order.itemImage || FALLBACK_IMAGE}
            alt={order.itemName}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold">
              {order.quantity} × {order.itemName}
            </p>
            <StatusBadge status={order.status} />
          </div>
          <p className="mt-0.5 truncate text-xs text-ink-soft">
            {order.vendorName} · {order.customerName || order.customerEmail}
          </p>
          <p className="mt-1 line-clamp-1 text-xs text-ink-soft">
            {order.customization}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
            <span className="flex items-center gap-1">
              <CalendarDays className="size-3.5" /> {formatDate(order.deliveryDate)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" />
              <span className="max-w-56 truncate">{order.deliveryAddress}</span>
            </span>
          </div>
          {order.deliveryMessage && (
            <p className="mt-1 text-xs italic text-ink-soft">
              &ldquo;{order.deliveryMessage}&rdquo;
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <p className="font-display text-lg font-bold text-primary">
            {formatPrice(order.totalPrice)}
          </p>
          {children && <div className="flex flex-wrap gap-2">{children}</div>}
        </div>
      </div>
    </div>
  );
}
