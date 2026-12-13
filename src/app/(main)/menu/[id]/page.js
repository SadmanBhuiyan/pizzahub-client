"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Crown,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getMenu, getMenuItem } from "@/lib/api";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import {
  CRUST_OPTIONS,
  FALLBACK_IMAGE,
  SIZE_OPTIONS,
  TOPPING_OPTIONS,
} from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Rating, { VegetarianBadge } from "@/components/menu/rating";
import MenuCard from "@/components/menu/menu-card";

export default function ItemDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const { addItem, setIsOpen } = useCart();
  const { isWishlisted, toggle } = useWishlist();

  const [item, setItem] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [size, setSize] = useState("Medium");
  const [crust, setCrust] = useState("Classic Hand Tossed");
  const [toppings, setToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace(`/sign-in?next=${encodeURIComponent(`/menu/${id}`)}`);
    }
  }, [isPending, user, id, router]);

  useEffect(() => {
    if (!id || !user) return;
    let active = true;

    getMenuItem(id)
      .then((data) => {
        if (!active) return;
        setItem(data.item);
        setVendor(data.vendor);

        return getMenu({ category: data.item.category, limit: 4 });
      })
      .then((data) => {
        if (active && data) {
          setSimilar((data.items || []).filter((entry) => entry._id !== id).slice(0, 3));
        }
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
  }, [id, user]);

  const sizeOption = SIZE_OPTIONS.find((option) => option.value === size);
  const crustOption = CRUST_OPTIONS.find((option) => option.value === crust);
  const toppingPrice = toppings.reduce((sum, value) => {
    const found = TOPPING_OPTIONS.find((option) => option.value === value);
    return sum + (found?.price || 0);
  }, 0);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    return (
      Number(item.price) +
      (sizeOption?.price || 0) +
      (crustOption?.price || 0) +
      toppingPrice
    );
  }, [item, sizeOption, crustOption, toppingPrice]);

  const gallery = useMemo(() => {
    if (!item) return [];
    return [...new Set([item.image, ...(item.images || [])].filter(Boolean))];
  }, [item]);

  const toggleTopping = (value) => {
    setToppings((current) =>
      current.includes(value)
        ? current.filter((entry) => entry !== value)
        : [...current, value]
    );
  };

  const handleAddToCart = (goToCheckout = false) => {
    if (!item) return;

    if (!user || user.role !== "customer") {
      toast.error("Only customer accounts can order pizzas.");
      return;
    }

    const customization = [
      `${size} size`,
      crust,
      ...(toppings.length ? toppings : ["No extra toppings"]),
    ].join(", ");

    addItem({
      cartKey: `${item._id}-${size}-${crust}-${toppings.slice().sort().join("|")}`,
      itemId: item._id,
      name: item.name,
      image: item.image,
      vendorId: item.vendorId,
      vendorName: item.vendorName,
      unitPrice,
      quantity,
      size,
      crust,
      toppings,
      customization,
    });

    toast.success(`${quantity} × ${item.name} added to your tray`);

    if (goToCheckout) {
      setIsOpen(false);
      router.push("/checkout");
    }
  };

  if (isPending || (loading && !item && !error)) {
    return (
      <div className="page-shell grid gap-10 py-12 lg:grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-3xl" />
        <div className="space-y-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page-shell flex min-h-96 flex-col items-center justify-center gap-3 py-20 text-center">
        <p className="font-display text-2xl font-semibold">Sign in to see this pizza</p>
        <p className="text-sm text-ink-soft">
          Item details are private, just like your secret topping combination.
        </p>
        <Button onClick={() => router.push(`/sign-in?next=/menu/${id}`)}>
          Go to sign in
        </Button>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="page-shell flex min-h-96 flex-col items-center justify-center gap-3 py-20 text-center">
        <p className="font-display text-2xl font-semibold">
          This pizza is not available
        </p>
        <p className="text-sm text-ink-soft">
          {error || "It may have been removed or marked unavailable by the vendor."}
        </p>
        <Link href="/menu" className="text-sm font-semibold text-primary hover:underline">
          Back to the full menu
        </Link>
      </div>
    );
  }

  const liked = isWishlisted(item._id);
  const canOrder = user.role === "customer";

  return (
    <div className="page-shell py-8 lg:py-12">
      <nav className="flex items-center gap-1 text-xs text-ink-soft">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/menu" className="hover:text-ink">
          Menu
        </Link>
        <ChevronRight className="size-3" />
        <span className="truncate text-ink">{item.name}</span>
      </nav>

      <Link
        href="/menu"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Back to menu
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-[2rem] ring-1 ring-foreground/10">
            <Image
              src={activeImage || item.image || FALLBACK_IMAGE}
              alt={item.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-1.5">
              {item.isFeatured && (
                <Badge className="border-amber/30 bg-secondary font-bold text-secondary-foreground">
                  <Crown className="size-3" /> Premium
                </Badge>
              )}
              <VegetarianBadge show={item.isVegetarian} />
            </div>
            <button
              type="button"
              onClick={() => toggle(item._id, item.name)}
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              className={`absolute top-4 right-4 flex size-10 items-center justify-center rounded-full shadow-sm transition ${
                liked
                  ? "bg-primary text-primary-foreground"
                  : "bg-white/90 text-ink hover:bg-white dark:bg-black/60 dark:text-white"
              }`}
            >
              <Heart className={`size-4 ${liked ? "fill-current" : ""}`} />
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {gallery.map((url) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(url)}
                  aria-label="View image"
                  className={`relative size-16 shrink-0 overflow-hidden rounded-xl ring-2 transition ${
                    (activeImage || item.image) === url
                      ? "ring-primary"
                      : "ring-border hover:ring-primary/50"
                  }`}
                >
                  <Image
                    src={url}
                    alt={`${item.name} preview`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-card p-3 ring-1 ring-foreground/8">
              <p className="font-display text-lg font-bold">{item.rating ? item.rating.toFixed(1) : "New"}</p>
              <p className="text-[11px] text-ink-soft">Rating</p>
            </div>
            <div className="rounded-2xl bg-card p-3 ring-1 ring-foreground/8">
              <p className="font-display text-lg font-bold">{item.ratingCount || 0}</p>
              <p className="text-[11px] text-ink-soft">Reviews</p>
            </div>
            <div className="rounded-2xl bg-card p-3 ring-1 ring-foreground/8">
              <p className="font-display text-lg font-bold">
                {item.isVegetarian ? "Veg" : "Meat"}
              </p>
              <p className="text-[11px] text-ink-soft">Type</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
            <Store className="size-4" />
            <span>{item.vendorName}</span>
            {vendor?.isPremium && (
              <Badge className="bg-secondary/20 text-[#8a5b00]">Premium kitchen</Badge>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
            <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium ring-1 ring-border">
              {item.category}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-4" />
                {item.location}
              </span>
            )}
          </div>

          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            {item.name}
          </h1>
          <div className="mt-3">
            <Rating value={item.rating} count={item.ratingCount} className="text-sm" />
          </div>
          <p className="mt-4 text-ink-soft">{item.description}</p>

          {item.ingredients?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.ingredients.map((ingredient) => (
                <Badge key={ingredient} variant="outline">
                  {ingredient}
                </Badge>
              ))}
            </div>
          )}

          <div className="mt-6 rounded-3xl bg-card p-5 ring-1 ring-foreground/8">
            <div className="space-y-6">
              <section>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">1. Choose a size</h2>
                  <span className="text-xs text-ink-soft">Required</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {SIZE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSize(option.value)}
                      className={`rounded-xl px-2 py-3 text-center text-sm transition ${
                        size === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-surface ring-1 ring-border hover:ring-primary/50"
                      }`}
                    >
                      <span className="block font-semibold">{option.value}</span>
                      <span className="mt-0.5 block text-xs opacity-80">
                        {option.price ? `+${formatPrice(option.price)}` : "Included"}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">2. Pick a crust</h2>
                  <span className="text-xs text-ink-soft">Required</span>
                </div>
                <div className="mt-3 space-y-2">
                  {CRUST_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setCrust(option.value)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition ${
                        crust === option.value
                          ? "bg-basil-soft text-basil ring-1 ring-basil"
                          : "bg-surface ring-1 ring-border hover:ring-primary/40"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <span
                          className={`flex size-4 items-center justify-center rounded-full border ${
                            crust === option.value
                              ? "border-basil bg-basil text-white"
                              : "border-border"
                          }`}
                        >
                          {crust === option.value && <Check className="size-3" />}
                        </span>
                        {option.value}
                      </span>
                      <span className="text-xs">
                        {option.price ? `+${formatPrice(option.price)}` : "Free"}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">3. Add toppings</h2>
                  <span className="text-xs text-ink-soft">Optional</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOPPING_OPTIONS.map((option) => {
                    const active = toppings.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => toggleTopping(option.value)}
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-surface ring-1 ring-border hover:ring-primary/40"
                        }`}
                      >
                        {active && <Check className="size-3" />}
                        {option.value}
                        <span className="opacity-70">+{formatPrice(option.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <div className="flex items-center gap-1 rounded-full border border-border p-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Minus />
                </Button>
                <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                >
                  <Plus />
                </Button>
              </div>

              <div className="text-right">
                <p className="text-xs text-ink-soft">Total</p>
                <p className="font-display text-3xl font-bold text-primary">
                  {formatPrice(unitPrice * quantity)}
                </p>
              </div>
            </div>

            {canOrder ? (
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Button
                  variant="outline"
                  className="h-12 text-base"
                  onClick={() => handleAddToCart()}
                >
                  <ShoppingBag /> Add to cart
                </Button>
                <Button
                  className="h-12 text-base"
                  onClick={() => handleAddToCart(true)}
                >
                  Order now
                </Button>
              </div>
            ) : (
              <div className="mt-4 rounded-xl bg-surface-low p-3 text-center text-sm">
                <p className="font-semibold">Only customers can place orders.</p>
                <p className="mt-1 text-xs text-ink-soft">
                  You are signed in as a {user.role}.{" "}
                  <Link href="/dashboard" className="font-semibold text-primary hover:underline">
                    Go to your dashboard
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">You might also like</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((entry) => (
              <MenuCard key={entry._id} item={entry} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
