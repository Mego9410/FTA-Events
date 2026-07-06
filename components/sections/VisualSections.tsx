import Image from "next/image";
import type { ImageKey } from "@/lib/images";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  image: ImageKey;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  align?: "left" | "center";
  size?: "default" | "tall";
  priority?: boolean;
};

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  children,
  align = "left",
  size = "default",
  priority = true,
}: PageHeroProps) {
  return (
    <section className={cn("page-hero", size === "tall" && "page-hero--tall")}>
      <Image
        src={IMAGES[image]}
        alt=""
        fill
        className="page-hero__img"
        priority={priority}
        sizes="100vw"
      />
      <div className="page-hero__scrim" aria-hidden />
      <div className="page-hero__grain" aria-hidden />
      <div className="container page-hero__inner">
        <div
          className={cn(
            "page-hero__content",
            align === "center" && "page-hero__content--center",
          )}
        >
          {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
          <h1 className="page-hero__title">{title}</h1>
          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
          {children && <div className="page-hero__actions">{children}</div>}
        </div>
      </div>
    </section>
  );
}

type ImagePanelProps = {
  image?: ImageKey;
  logoSrc?: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  reverse?: boolean;
  band?: boolean;
  action?: React.ReactNode;
};

export function ImagePanel({
  image,
  logoSrc,
  imageAlt,
  eyebrow,
  title,
  children,
  reverse,
  band,
  action,
}: ImagePanelProps) {
  return (
    <section className={cn("image-panel-section", band && "band")}>
      <div className="container">
        <div className={cn("image-panel", reverse && "image-panel--reverse")}>
          <div
            className={cn(
              "image-panel__media",
              logoSrc && "image-panel__media--logo",
            )}
          >
            <Image
              src={logoSrc ?? IMAGES[image!]}
              alt={imageAlt}
              fill
              className={logoSrc ? "object-contain p-10" : "object-cover"}
              sizes="(max-width: 980px) 100vw, 50vw"
            />
            <div className="image-panel__frame" aria-hidden />
          </div>
          <div className="image-panel__body">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="h2 mt-2">{title}</h2>
            <div className="image-panel__text">{children}</div>
            {action}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhotoBreak({
  image,
  caption,
}: {
  image: ImageKey;
  caption?: string;
}) {
  return (
    <section className="photo-break">
      <Image
        src={IMAGES[image]}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="photo-break__scrim" aria-hidden />
      {caption && (
        <div className="container photo-break__caption">
          <p>{caption}</p>
        </div>
      )}
    </section>
  );
}

type InfoTileProps = {
  icon?: React.ReactNode;
  title: string;
  children: React.ReactNode;
};

export function InfoTile({ icon, title, children }: InfoTileProps) {
  return (
    <article className="info-tile">
      {icon && <div className="info-tile__icon">{icon}</div>}
      <h3 className="info-tile__title">{title}</h3>
      <div className="info-tile__body">{children}</div>
    </article>
  );
}

export function InfoTileGrid({ children }: { children: React.ReactNode }) {
  return <div className="info-tile-grid">{children}</div>;
}

export function TrustStrip({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <section className="trust-strip">
      <div className="container">
        <div className="trust-strip__grid">
          {items.map((item) => (
            <div key={item.label} className="trust-strip__item">
              <span className="trust-strip__value">{item.value}</span>
              <span className="trust-strip__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GoldCtaBand({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="gold-cta-band">
      <div className="container gold-cta-band__inner">
        <h2 className="gold-cta-band__title">{title}</h2>
        <div className="gold-cta-band__body">{children}</div>
      </div>
    </section>
  );
}

export function PricingPanel({
  image,
  title,
  price,
  priceNote,
  children,
  action,
}: {
  image: ImageKey;
  title: string;
  price: string;
  priceNote?: string;
  children: React.ReactNode;
  action: React.ReactNode;
}) {
  return (
    <section className="pricing-panel">
      <div className="container">
        <div className="pricing-panel__card">
          <div className="pricing-panel__visual">
            <Image
              src={IMAGES[image]}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 980px) 100vw, 45vw"
            />
            <div className="pricing-panel__visual-scrim" aria-hidden />
            <div className="pricing-panel__price-tag">
              <span className="pricing-panel__price">{price}</span>
              {priceNote && (
                <span className="pricing-panel__price-note">{priceNote}</span>
              )}
            </div>
          </div>
          <div className="pricing-panel__body">
            <h2 className="h2">{title}</h2>
            <div className="pricing-panel__text">{children}</div>
            <div className="pricing-panel__action">{action}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DirectorShowcase({
  name,
  initials,
  role,
  bio,
  image,
  reverse,
}: {
  name: string;
  initials: string;
  role: string;
  bio: string;
  image: ImageKey;
  reverse?: boolean;
}) {
  return (
    <article className={cn("director-showcase", reverse && "director-showcase--reverse")}>
      <div className="director-showcase__photo">
        <Image
          src={IMAGES[image]}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 980px) 100vw, 50vw"
        />
        <div className="director-showcase__photo-scrim" aria-hidden />
        <div className="director-showcase__monogram" aria-hidden>
          {initials}
        </div>
      </div>
      <div className="director-showcase__body">
        <p className="eyebrow">Director</p>
        <h2 className="h2">{name}</h2>
        <p className="director-showcase__role">{role}</p>
        <p className="director-showcase__bio">{bio}</p>
      </div>
    </article>
  );
}

export function FeaturedQuote({
  quote,
  attribution,
}: {
  quote: string;
  attribution?: string;
}) {
  return (
    <blockquote className="featured-quote">
      <div className="featured-quote__stars" aria-label="5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Image
            key={i}
            src="/assets/icons/star-yellow-plain-icon.svg"
            alt=""
            width={22}
            height={22}
          />
        ))}
      </div>
      <p className="featured-quote__text">&ldquo;{quote}&rdquo;</p>
      {attribution && (
        <footer className="featured-quote__who">— {attribution}</footer>
      )}
    </blockquote>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("section-intro", center && "section-intro--center")}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {subtitle && <p className="section-intro__sub">{subtitle}</p>}
    </div>
  );
}
