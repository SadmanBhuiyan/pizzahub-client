"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  Crown,
  Heart,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  PlusCircle,
  Receipt,
  Settings,
  ShoppingBag,
  Store,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { roleHome, roleLabel } from "@/lib/roles";
import { initials } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";

const navigation = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: Home },
    { href: "/dashboard/customer/orders", label: "My Orders", icon: ShoppingBag },
    { href: "/dashboard/customer/wishlist", label: "My Wishlist", icon: Heart },
    { href: "/dashboard/profile", label: "Profile Settings", icon: Settings },
  ],
  vendor: [
    { href: "/dashboard/vendor", label: "Overview", icon: Home },
    { href: "/dashboard/vendor/menu", label: "My Menu Items", icon: UtensilsCrossed },
    { href: "/dashboard/vendor/menu/new", label: "Add Menu Item", icon: PlusCircle },
    { href: "/dashboard/vendor/orders", label: "Customer Orders", icon: ClipboardList },
    { href: "/dashboard/vendor/subscription", label: "Subscription", icon: Crown },
    { href: "/dashboard/profile", label: "Profile Settings", icon: Settings },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
    { href: "/dashboard/admin/menu", label: "Manage Menu Items", icon: ListChecks },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: Receipt },
    { href: "/dashboard/profile", label: "Profile Settings", icon: Settings },
  ],
};

function isActive(pathname, href) {
  if (href === "/dashboard/customer" || href === "/dashboard/vendor" || href === "/dashboard/admin") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function DashboardShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (isPending || signingOut) return;

    if (!user) {
      router.replace(`/sign-in?next=${encodeURIComponent(pathname)}`);
      return;
    }

    const section = pathname.split("/")[2];

    if (
      ["customer", "vendor", "admin"].includes(section) &&
      section !== user.role
    ) {
      router.replace(roleHome(user.role));
    }
  }, [isPending, user, pathname, router, signingOut]);

  const closeMobileNav = () => setMobileOpen(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    const { error } = await authClient.signOut();

    if (error) {
      setSigningOut(false);
      toast.error(error.message || "We could not sign you out. Please try again.");
      return;
    }

    toast.success("You have been logged out");
    router.push("/");
  };

  if (isPending || !user) {
    return (
      <div className="page-shell py-16">
        <Skeleton className="h-10 w-56" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const links = navigation[user.role] || navigation.customer;

  const sidebar = (
    <div className="flex h-full flex-col bg-[#1e1e1e] text-white">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo light />
        <button
          type="button"
          className="text-white/70 hover:text-white lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close dashboard menu"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="mx-4 rounded-2xl bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage src={user.image || ""} alt={user.name} />
            <AvatarFallback className="bg-secondary text-secondary-foreground">
              {initials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-white/50">{roleLabel(user.role)}</p>
          </div>
        </div>
        {user.role === "vendor" && (
          <Badge
            className={`mt-3 ${
              user.subscriptionPlan === "premium"
                ? "bg-secondary/20 text-secondary"
                : "bg-white/10 text-white/70"
            }`}
          >
            <Crown className="size-3" />
            {user.subscriptionPlan === "premium" ? "Premium plan" : "Free plan"}
          </Badge>
        )}
      </div>

      <nav className="mt-5 flex-1 space-y-1 overflow-y-auto px-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMobileNav}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              isActive(pathname, link.href)
                ? "bg-primary text-primary-foreground"
                : "text-white/65 hover:bg-white/10 hover:text-white"
            }`}
          >
            <link.icon className="size-4" />
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <Link
          href="/"
          onClick={closeMobileNav}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/65 transition hover:bg-white/10 hover:text-white"
        >
          <Store className="size-4" /> Back to store
        </Link>
        <button
          type="button"
          disabled={signingOut}
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/65 transition hover:bg-red-500/15 hover:text-red-300 disabled:opacity-60"
        >
          <LogOut className="size-4" /> {signingOut ? "Logging out..." : "Log out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close dashboard menu"
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border bg-canvas/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Open dashboard menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-ink-soft uppercase">
                {roleLabel(user.role)} dashboard
              </p>
              <p className="text-sm font-semibold">Hello, {user.name.split(" ")[0]}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/"
              className="hidden items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-muted hover:text-ink sm:flex"
            >
              View site
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Open profile menu"
                className="ml-1 rounded-full outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Avatar className="size-9">
                  <AvatarImage src={user.image || ""} alt={user.name} />
                  <AvatarFallback className="bg-basil-soft text-basil">
                    {initials(user.name)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <span className="block truncate text-sm font-semibold text-ink">
                    {user.name}
                  </span>
                  <span className="block truncate text-xs font-normal text-ink-soft">
                    {user.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
                  <Settings /> Profile settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  variant="destructive"
                  disabled={signingOut}
                  onClick={handleSignOut}
                >
                  <LogOut /> {signingOut ? "Logging out..." : "Log out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
