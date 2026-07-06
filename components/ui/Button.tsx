"use client";

import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { trackWixCheckoutClick } from "@/components/Analytics";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "dark"
  | "outline"
  | "outline-ink"
  | "outline-on-dark"
  | "outline-on-gold"
  | "ghost";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  dark: "btn-dark",
  outline: "btn-outline",
  "outline-ink": "btn-outline-ink",
  "outline-on-dark": "btn-outline-on-dark",
  "outline-on-gold": "btn-outline-on-gold",
  ghost: "btn-ghost",
};

type ButtonProps = {
  variant?: Variant;
  size?: "sm" | "lg";
  href?: string;
  external?: boolean;
  showArrow?: boolean;
  trackLabel?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  "aria-label"?: string;
};

export function Button({
  variant = "primary",
  size,
  href,
  external,
  showArrow = false,
  trackLabel,
  className,
  children,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "btn",
    variantClass[variant],
    size === "sm" && "btn-sm",
    size === "lg" && "btn-lg",
    className,
  );

  const content = (
    <>
      {children}
      {showArrow && <ArrowIcon />}
    </>
  );

  const handleExternalClick = () => {
    if (trackLabel) trackWixCheckoutClick(trackLabel);
    onClick?.();
  };

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={handleExternalClick}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
