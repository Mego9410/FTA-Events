import Image from "next/image";
import Link from "next/link";
import { EventCard } from "@/components/cards/Cards";
import { PageHero, SectionIntro } from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/metadata";
import { SEMINAR_EVENTS } from "@/lib/wix-links";

export const metadata = buildMetadata({
  title: "Save Your Spot — Seminar",
  description: "Book your place at the Ultimate Exit Strategy Seminar.",
  path: "/sellers-seminar/book-now",
});

const PERKS = [
  "2 hours CPD included",
  "£25 per ticket — proceeds to Wells on Wheels charity",
  "Expert panel: brokers, finance & legal",
  "Limited seats for personal interaction",
  "Clear action plan to take home",
] as const;

function shareUrl(platform: "facebook" | "twitter" | "linkedin", url: string) {
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(
    "Check out this event. Hope to see you there!",
  );
  switch (platform) {
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${encoded}&quote=${text}`;
    case "twitter":
      return `https://twitter.com/intent/tweet?url=${encoded}&text=${text}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`;
  }
}

export default function SeminarBookNowPage() {
  return (
    <>
      <PageHero
        image="londonSkyline"
        eyebrow="Book now"
        title="Save your spot"
        subtitle="Choose your seminar date and reserve your seat."
        align="center"
      />

      <Section>
        <Container>
          <Link
            href="/sellers-seminar"
            className="link-gold mb-8 inline-flex text-sm"
          >
            ← Back to seminar
          </Link>
          <div className="book-now-layout">
            <aside className="book-now-aside">
              <div className="book-now-aside__image">
                <Image
                  src={IMAGES.seminarAudience}
                  alt="Evening seminar audience"
                  fill
                  className="object-cover"
                  sizes="(max-width: 980px) 100vw, 50vw"
                />
              </div>
              <h2 className="h3">What&apos;s included</h2>
              <div className="book-now-perks mt-4">
                {PERKS.map((perk) => (
                  <div key={perk} className="book-now-perk">
                    <span className="book-now-perk__dot" aria-hidden />
                    {perk}
                  </div>
                ))}
              </div>
            </aside>
            <div>
              <SectionIntro
                eyebrow="Select a date"
                title="Choose your seminar"
                subtitle="Tickets are sold via our secure booking partner."
              />
              <div className="event-list">
                {SEMINAR_EVENTS.map((event) => (
                  <div key={event.id}>
                    <EventCard
                      title={event.title}
                      dateLabel={event.dateLabel}
                      venue={event.venue}
                      wixUrl={event.wixUrl}
                      buyLabel={event.buyLabel ?? "Buy Tickets"}
                      timeLabel={event.timeLabel}
                      address={event.address}
                      image={
                        event.id === "seminar-birmingham"
                          ? "seminarHero"
                          : "hotelVenue"
                      }
                    />
                    <div className="share-row px-2">
                      <a
                        href={shareUrl("facebook", event.wixUrl)}
                        className="share-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Share on Facebook
                      </a>
                      <a
                        href={shareUrl("twitter", event.wixUrl)}
                        className="share-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Share on X
                      </a>
                      <a
                        href={shareUrl("linkedin", event.wixUrl)}
                        className="share-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Share on LinkedIn
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
