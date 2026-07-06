import type { LucideIcon } from "lucide-react";

type TopicCardProps = {
  number: number;
  title: string;
  description: string;
  outcomes: readonly string[];
  icon: LucideIcon;
};

export function TopicCard({
  number,
  title,
  description,
  outcomes,
  icon: Icon,
}: TopicCardProps) {
  return (
    <article className="topic-card topic-card--rich reveal-up">
      <div className="topic-card__head">
        <div className="topic-card__icon-wrap" aria-hidden>
          <Icon size={22} strokeWidth={1.75} />
        </div>
        <span className="topic-card__num">Topic {number}</span>
      </div>
      <h2 className="h3">{title}</h2>
      <p className="topic-card__desc">{description}</p>
      <div className="topic-card__outcomes">
        <p className="topic-card__outcomes-label">
          After attending the course, you will be able to:
        </p>
        <ul>
          {outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

type BonusCardProps = {
  number: number;
  title: string;
  icon: LucideIcon;
};

export function BonusCard({ number, title, icon: Icon }: BonusCardProps) {
  return (
    <article className="bonus-card reveal-up">
      <div className="bonus-card__icon" aria-hidden>
        <Icon size={24} strokeWidth={1.75} />
      </div>
      <span className="bonus-card__num">{String(number).padStart(2, "0")}</span>
      <p className="bonus-card__title">{title}</p>
    </article>
  );
}
