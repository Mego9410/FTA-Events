import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("container", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  band,
}: {
  children: React.ReactNode;
  className?: string;
  band?: boolean;
}) {
  if (band) {
    return (
      <div className="band">
        <section className={cn("section section-flush", className)}>{children}</section>
      </div>
    );
  }
  return <section className={cn("section", className)}>{children}</section>;
}

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="sec-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
        {subtitle && <p className="sec-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
