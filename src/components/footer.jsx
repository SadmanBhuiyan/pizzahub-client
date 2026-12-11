import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/logo";
import XLogo from "@/components/x-logo";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#1e1e1e] text-white/75">
      <div className="page-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed">
            Local pizza shops, big flavour. Build your perfect pie and get it
            delivered hot and fresh to your door.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-sans text-sm font-bold tracking-wide text-white uppercase">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-secondary">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-secondary">
                Browse Menu
              </Link>
            </li>
            <li>
              <Link href="/sign-in" className="hover:text-secondary">
                Sign In
              </Link>
            </li>
            <li>
              <Link href="/sign-up" className="hover:text-secondary">
                Create Account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-sans text-sm font-bold tracking-wide text-white uppercase">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" />
              <span>12 Slice Street, Dhanmondi, Dhaka 1205</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-secondary" />
              <span>+880 1700 000 111</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-secondary" />
              <span>hello@pizzahub.test</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-sans text-sm font-bold tracking-wide text-white uppercase">
            Follow us
          </h3>
          <div className="flex items-center gap-2">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PizzaHub on X"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary hover:text-white"
            >
              <XLogo className="size-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PizzaHub on Instagram"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="size-4"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PizzaHub on Facebook"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-primary hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4"
                aria-hidden="true"
              >
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
          </div>
          <p className="mt-5 text-xs leading-relaxed">
            Open every day, 11:00 AM – 23:00 PM.
            <br />
            Delivery within 45 minutes.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-shell flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} PizzaHub. All rights reserved.</p>
          <p>Made with fresh dough and a lot of cheese.</p>
        </div>
      </div>
    </footer>
  );
}
