import Image from "next/image";
import { EventCard } from "@/components/cards/Cards";
import { PageHero, SectionIntro } from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/metadata";
import { MASTERCLASS_EVENTS } from "@/lib/wix-links";

export const metadata = buildMetadata({
  title: "Book Now — Masterclass",
  description: "Upcoming Buying a Dental Practice Masterclass dates and venues.",
  path: "/buyersmasterclass/book-now",
});

const PERKS = [
  "8 curriculum topics in one day",
  "6 exclusive bonuses & templates",
  "4 hours CPD on completion",
  "Direct access to Andy Acton & Chris Strevens",
  "Member pricing available (£249.50 + VAT)",
] as const;

export default function MasterclassBookNowPage() {
  const events = MASTERCLASS_EVENTS;

  return (
    <>
      <PageHero
        image="hotelVenue"
        eyebrow="Reserve your seat"
        title="Upcoming events"
        subtitle="Choose your date and secure your place on the Buying a Dental Practice Masterclass."
        align="center"
      />

      <Section>
        <Container>
          <div className="book-now-layout">
            <aside className="book-now-aside">
              <div className="book-now-aside__image">
                <Image
                  src={IMAGES.masterclassAudience}
                  alt="Masterclass audience in a conference setting"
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
                title="Choose your masterclass"
                subtitle="Tickets are sold via our secure booking partner. Click Buy Tickets to complete your purchase."
              />
              {events.length === 0 ? (
                <p className="text-[var(--fg-2)]">
                  No masterclass dates are open right now — check back soon or contact us.
                </p>
              ) : (
                <div className="event-list">
                  {events.map((event) => (
                    <EventCard
                      key={event.id}
                      title={event.title}
                      dateLabel={event.dateLabel}
                      venue={event.venue}
                      wixUrl={event.wixUrl}
                      buyLabel={event.buyLabel}
                      timeLabel={event.timeLabel}
                      address={event.address}
                      image="masterclassHero"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
