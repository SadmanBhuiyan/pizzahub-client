"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Loader2,
  MapPin,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { createOrder } from "@/lib/api";
import { useCart } from "@/lib/cart-context";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { formatPrice, todayInput } from "@/lib/format";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { items, subtotal, clearCart } = useCart();

  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setDeliveryDate(todayInput());
  }, []);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/sign-in?next=/checkout");
    }
  }, [isPending, session, router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const fail = (message) => {
      setError(message);
      toast.error(message);
      // The alert sits above the form, so bring it into view on small screens.
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (!deliveryDate) {
      return fail("Please choose a delivery date");
    }

    if (deliveryDate < todayInput()) {
      return fail("Delivery date cannot be in the past");
    }

    if (deliveryAddress.trim().length < 10) {
      return fail("Please enter a full delivery address (at least 10 characters)");
    }

    setLoading(true);

    try {
      const data = await createOrder({
        items: items.map((item) => ({
          itemId: item.itemId,
          quantity: item.quantity,
          size: item.size,
          crust: item.crust,
          toppings: item.toppings,
        })),
        deliveryDate,
        deliveryAddress,
        deliveryMessage,
      });

      clearCart();
      toast.success(data.message || "Order placed successfully!");
      router.push("/dashboard/customer/orders?placed=1");
    } catch (requestError) {
      const message =
        requestError.message ||
        "We could not place your order. Please try again.";
      fail(message);
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="page-shell py-12">
        <Skeleton className="h-10 w-64" />
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96 lg:col-span-2" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  const user = session?.user;

  if (user && user.role !== "customer") {
    return (
      <div className="page-shell flex min-h-96 flex-col items-center justify-center gap-3 py-20 text-center">
        <ShoppingBag className="size-10 text-primary" />
        <h1 className="font-display text-2xl font-bold">Customers only</h1>
        <p className="max-w-md text-sm text-ink-soft">
          Vendor and admin accounts cannot place orders. Use a customer account
          to check out.
        </p>
        <Link href="/dashboard" className={buttonVariants()}>
          Go to dashboard
        </Link>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="page-shell flex min-h-96 flex-col items-center justify-center gap-3 py-20 text-center">
        <ShoppingBag className="size-10 text-primary" />
        <h1 className="font-display text-3xl font-bold">Your tray is empty</h1>
        <p className="max-w-md text-sm text-ink-soft">
          Add a pizza to your tray before heading to checkout.
        </p>
        <Link href="/menu" className={buttonVariants()}>
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="page-shell py-10 lg:py-14">
      <p className="eyebrow text-primary">Almost there</p>
      <h1 className="mt-2 font-display text-4xl font-bold">Checkout</h1>
      <p className="mt-2 text-ink-soft">
        Tell the kitchen where and when to send your pizza.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl bg-card p-6 ring-1 ring-foreground/8">
            <h2 className="font-display text-xl font-semibold">Delivery details</h2>

            {error && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-destructive/20 bg-tomato-soft px-3 py-2.5 text-sm font-medium text-destructive"
              >
                {error}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <Label htmlFor="deliveryDate" className="mb-1.5 flex items-center gap-1.5">
                  <CalendarDays className="size-4" /> Delivery date
                </Label>
                <Input
                  id="deliveryDate"
                  type="date"
                  min={todayInput()}
                  value={deliveryDate}
                  onChange={(event) => setDeliveryDate(event.target.value)}
                  className="h-11"
                />
              </div>

              <div>
                <Label htmlFor="deliveryAddress" className="mb-1.5 flex items-center gap-1.5">
                  <MapPin className="size-4" /> Delivery address
                </Label>
                <Textarea
                  id="deliveryAddress"
                  rows={3}
                  placeholder="House, road, area, city and any landmark"
                  value={deliveryAddress}
                  onChange={(event) => setDeliveryAddress(event.target.value)}
                  className="min-h-24"
                />
              </div>

              <div>
                <Label htmlFor="deliveryMessage" className="mb-1.5 flex items-center gap-1.5">
                  <MessageSquare className="size-4" /> Message for the kitchen
                  <span className="font-normal text-ink-soft">(optional)</span>
                </Label>
                <Textarea
                  id="deliveryMessage"
                  rows={2}
                  maxLength={500}
                  placeholder="Extra napkins, ring the bell twice, leave at the door..."
                  value={deliveryMessage}
                  onChange={(event) => setDeliveryMessage(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-card p-6 ring-1 ring-foreground/8">
            <h2 className="font-display text-xl font-semibold">
              Ordering as
            </h2>
            <div className="mt-3 rounded-xl bg-surface-low p-4 text-sm">
              <p className="font-semibold">{user?.name}</p>
              <p className="text-ink-soft">{user?.email}</p>
            </div>
            <p className="mt-3 text-xs text-ink-soft">
              Need to change your profile details?{" "}
              <Link href="/dashboard/profile" className="font-semibold text-primary hover:underline">
                Edit profile
              </Link>
            </p>
          </div>
        </div>

        <aside className="h-fit space-y-4 rounded-3xl bg-card p-6 ring-1 ring-foreground/8 lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-semibold">Your order</h2>

          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.cartKey} className="flex gap-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.image || FALLBACK_IMAGE}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="line-clamp-2 text-xs text-ink-soft">
                    {item.customization}
                  </p>
                </div>
                <span className="text-sm font-semibold">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-soft">Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-soft">Delivery</span>
              <span className="font-semibold text-basil">Free</span>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-display text-2xl font-bold text-primary">
              {formatPrice(subtotal)}
            </span>
          </div>

          <Button type="submit" className="h-12 w-full text-base" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> Placing order...
              </>
            ) : (
              <>Place order</>
            )}
          </Button>
          <p className="text-center text-xs text-ink-soft">
            One order is created per cart item. The vendor accepts or rejects
            each order.
          </p>
        </aside>
      </form>
    </div>
  );
}
