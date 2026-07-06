"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", href: "/buyersmasterclass" },
  { label: "About", href: "/buyersmasterclass/about" },
  { label: "The Masterclass", href: "/buyersmasterclass/the-masterclass" },
  { label: "Directors", href: "/buyersmasterclass/directors" },
  { label: "Testimonials", href: "/buyersmasterclass/testimonials" },
] as const;

export function MasterclassNav() {
  const pathname = usePathname();

  return (
    <div className="border-b border-[var(--border)] bg-[var(--surface-2)]">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-3">
        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
          aria-label="Masterclass"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-bold text-[var(--ink)] transition-colors hover:text-[var(--gold-deep)]",
                pathname === link.href && "text-[var(--gold-deep)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Button href="/buyersmasterclass/book-now" variant="primary" size="sm">
          Book Now
        </Button>
      </div>
    </div>
  );
}
