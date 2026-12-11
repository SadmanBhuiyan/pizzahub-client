"use client";

import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";

export default function CartButton() {
  const pathname = usePathname();
  const { count, setIsOpen } = useCart();

  // The persistent cart lives on the shopping pages, not inside dashboards.
  if (pathname.startsWith("/dashboard")) return null;

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative rounded-full"
      aria-label={`Open cart with ${count} items`}
      onClick={() => setIsOpen(true)}
    >
      <ShoppingBag />
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
          {count}
        </span>
      )}
    </Button>
  );
}
