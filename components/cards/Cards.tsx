import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { ImageKey } from "@/lib/images";
import { IMAGES } from "@/lib/images";

type ProgrammeCardProps = {
  title: string;
  description: string;
  href: string;
  image: ImageKey;
  imageAlt: string;
};

export function ProgrammeCard({
  title,
  description,
  href,
  image,
  imageAlt,
}: ProgrammeCardProps) {
  return (
    <article className="programme-card card reveal-up">
      <div className="programme-thumb">
        <Image
          src={IMAGES[image]}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="programme-body">
        <h3 className="h3">{title}</h3>
        <p>{description}</p>
        <Button href={href} variant="outline" showArrow className="mt-2 w-fit">
          Learn More
        </Button>
      </div>
    </article>
  );
}

type EventCardProps = {
  title: string;
  dateLabel: string;
  venue: string;
  wixUrl: string;
  buyLabel?: string;
  timeLabel?: string;
  address?: string;
  image?: ImageKey;
};

export function EventCard({
  title,
  dateLabel,
  venue,
  wixUrl,
  buyLabel = "Buy Tickets",
  timeLabel,
  address,
  image,
}: EventCardProps) {
  if (image) {
    return (
      <article className="event-card event-card--featured card">
        <div className="event-card__visual">
          <Image
            src={IMAGES[image]}
            alt=""
            fill
            className="object-cover"
            sizes="560px"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
            aria-hidden
          />
          <span className="date-chip absolute bottom-4 left-4">{dateLabel}</span>
        </div>
        <div className="event-card__content">
          <h3 className="h3">{title}</h3>
          <p className="event-venue">{venue}</p>
          {timeLabel && <p className="meta">{timeLabel}</p>}
          {address && <p className="meta">{address}</p>}
          <Button href={wixUrl} variant="primary" showArrow external trackLabel={title}>
            {buyLabel}
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="event-card card">
      <div className="event-card-top">
        <span className="date-chip">{dateLabel}</span>
        <h3 className="h3">{title}</h3>
        <p className="event-venue">{venue}</p>
        {timeLabel && <p className="meta">{timeLabel}</p>}
        {address && <p className="meta">{address}</p>}
      </div>
      <Button href={wixUrl} variant="outline" showArrow external trackLabel={title}>
        {buyLabel}
      </Button>
    </article>
  );
}

type FeatureCardProps = {
  number?: string;
  title: string;
  children: React.ReactNode;
  iconSrc?: string;
};

export function FeatureCard({ number, title, children, iconSrc }: FeatureCardProps) {
  return (
    <article className="feature-card card reveal-up">
      {iconSrc ? (
        <div className="disc-gold">
          <Image src={iconSrc} alt="" width={32} height={32} />
        </div>
      ) : number ? (
        <span className="eyebrow">{number}</span>
      ) : null}
      <h3 className="h4">{title}</h3>
      <div className="text-[14px] leading-relaxed text-[var(--fg-2)]">{children}</div>
    </article>
  );
}

type ExpertCardProps = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export function ExpertCard({ name, role, bio, initials }: ExpertCardProps) {
  return (
    <article className="expert-card card reveal-up">
      <div className="expert-photo">
        <div className="expert-monogram" aria-hidden>
          {initials}
        </div>
      </div>
      <h3 className="h4">{name}</h3>
      <p className="expert-role">{role}</p>
      <p className="text-[15px] leading-relaxed">{bio}</p>
    </article>
  );
}

type QuoteCardProps = {
  quote: string;
  attribution?: string;
};

export function QuoteCard({ quote, attribution }: QuoteCardProps) {
  return (
    <blockquote className="quote-card card reveal-up">
      <div className="stars" aria-label="5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Image
            key={i}
            src="/assets/icons/star-yellow-plain-icon.svg"
            alt=""
            width={18}
            height={18}
          />
        ))}
      </div>
      <p className="q">{quote}</p>
      {attribution && <footer className="who">{attribution}</footer>}
    </blockquote>
  );
}

export function UpcomingEvents({ children }: { children: React.ReactNode }) {
  return (
    <div className="upcoming-events">
      <h2 className="h2 mb-6">Upcoming events</h2>
      <div className="event-list">{children}</div>
    </div>
  );
}

export function EventListItem({
  title,
  dateLabel,
  venue,
  wixUrl,
  buyLabel = "Buy Tickets",
}: {
  title: string;
  dateLabel: string;
  venue: string;
  wixUrl: string;
  buyLabel?: string;
}) {
  return (
    <div className="event-list-item reveal-up">
      <div>
        <span className="kicker-date">{dateLabel}</span>
        <h3 className="h4 mt-1">{title}</h3>
        <p className="meta">{venue}</p>
      </div>
      <Button href={wixUrl} variant="outline" showArrow external size="sm" trackLabel={title}>
        {buyLabel}
      </Button>
    </div>
  );
}
