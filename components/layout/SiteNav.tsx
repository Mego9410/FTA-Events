"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Masterclass", href: "/buyersmasterclass" },
  { label: "Seminar", href: "/sellers-seminar" },
  { label: "Golf Day", href: "/golf-day" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const bookNowHref = pathname.startsWith("/sellers-seminar")
    ? "/sellers-seminar/book-now"
    : pathname.startsWith("/golf-day")
      ? "/golf-day"
      : "/buyersmasterclass/book-now";

  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link className="nav-logo" href="/">
          <Image
            src="/assets/logo.png"
            alt="Frank Taylor & Associates"
            width={160}
            height={40}
            priority
          />
        </Link>

        <nav className="nav-links hidden lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "nav-link",
                (link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href)) && "text-[var(--gold-deep)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="wa-chip hidden sm:inline-flex"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <Image
              src="/assets/icons/whatsapp-yellow-white-circle-icon.svg"
              alt=""
              width={34}
              height={34}
            />
          </a>
          <Button
            href={bookNowHref}
            variant="outline-ink"
            showArrow
            className="hidden min-[480px]:inline-flex"
          >
            Book Now
          </Button>
          <button
            type="button"
            className="btn btn-ghost lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[var(--border)] bg-white px-6 py-5 lg:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link text-lg"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href={bookNowHref} variant="primary" showArrow className="mt-2 w-fit">
              Book Now
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
