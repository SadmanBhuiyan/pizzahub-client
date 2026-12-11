import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Pizza, Star } from "lucide-react";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-[#1e1e1e] p-10 text-white lg:flex lg:flex-col">
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=80"
          alt="Fresh pizza on a table"
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-40"
        />
        <div className="relative z-10 flex h-full flex-col">
          <Logo light />
          <div className="mt-auto max-w-md">
            <p className="flex items-center gap-1 text-secondary">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="size-4 fill-current" />
              ))}
            </p>
            <p className="mt-3 font-display text-3xl leading-snug font-semibold">
              &ldquo;The easiest way to get a perfect pizza at home.&rdquo;
            </p>
            <p className="mt-3 text-sm text-white/70">
              Join thousands of local pizza lovers ordering from kitchens they
              trust.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-basil" /> Order from local
                vendors
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-basil" /> Customize every
                slice
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-basil" /> Save favourites to
                your wishlist
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col bg-canvas">
        <div className="flex items-center justify-between p-5 sm:px-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="ml-auto hidden items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink lg:inline-flex"
          >
            <ArrowLeft className="size-4" /> Back to home
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </div>

        <div className="flex items-center justify-center gap-2 p-6 text-xs text-ink-soft">
          <Pizza className="size-3.5" /> Made with fresh dough and a lot of cheese.
        </div>
      </div>
    </div>
  );
}
