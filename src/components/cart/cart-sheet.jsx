"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { FALLBACK_IMAGE } from "@/lib/constants";
import { authClient } from "@/lib/auth-client";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function CartSheet() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } =
    useCart();

  const handleCheckout = () => {
    setIsOpen(false);
    if (!session?.user) {
      router.push("/sign-in?next=/checkout");
      return;
    }
    if (session.user.role !== "customer") {
      router.push("/dashboard");
      return;
    }
    router.push("/checkout");
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle className="font-display text-2xl">Your pizza tray</SheetTitle>
          <SheetDescription>
            {items.length === 0
              ? "Nothing here yet — go find a slice you love."
              : `${items.length} item${items.length > 1 ? "s" : ""} ready to order.`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="size-7 text-ink-soft" />
              </span>
              <p className="font-semibold">Your tray is empty</p>
              <p className="max-w-xs text-sm text-ink-soft">
                Browse the menu and add a pizza to get started.
              </p>
              <Link
                href="/menu"
                onClick={() => setIsOpen(false)}
                className={buttonVariants({ className: "mt-2" })}
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3 rounded-2xl border border-border bg-surface p-3"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.image || FALLBACK_IMAGE}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="truncate font-semibold">{item.name}</p>
                      <p className="truncate text-xs text-ink-soft">
                        {item.vendorName}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      className="text-ink-soft transition hover:text-destructive"
                      onClick={() => removeItem(item.cartKey)}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  {item.customization && (
                    <p className="mt-1 line-clamp-2 text-xs text-ink-soft">
                      {item.customization}
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 rounded-full border border-border p-0.5">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.cartKey, item.quantity - 1)
                        }
                      >
                        <Minus />
                      </Button>
                      <span className="w-5 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.cartKey, item.quantity + 1)
                        }
                      >
                        <Plus />
                      </Button>
                    </div>
                    <span className="text-sm font-bold">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t border-border p-6">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-ink-soft">Subtotal</span>
              <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
            </div>
            <Button className="h-11 w-full text-base" onClick={handleCheckout}>
              Continue to checkout
            </Button>
            <p className="mt-2 text-center text-xs text-ink-soft">
              Delivery details are collected at checkout.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
