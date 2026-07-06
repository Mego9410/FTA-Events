import Image from "next/image";
import { ProgrammeCard } from "@/components/cards/Cards";
import { Button } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/sections/Section";
import { ImagePanel, TrustStrip } from "@/components/sections/VisualSections";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/metadata";
import { FTA_TRUST_STATS } from "@/lib/trust";

export const metadata = buildMetadata({
  title: "FTA Events",
  description:
    "Learn more about our exclusive events designed to help dental professionals buy, grow, and sell practices with confidence.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Section className="!pb-0">
        <Container>
          <div className="home-hero-wrap reveal-up">
            <Image
              src={IMAGES.homeHero}
              alt=""
              fill
              className="home-hero-wrap__img"
              priority
              sizes="1200px"
            />
            <div className="home-hero-wrap__scrim" aria-hidden />
            <div className="home-hero-wrap__content">
              <p className="eyebrow mb-4">Events</p>
              <h1 className="display">
                Learn more about our exclusive events designed to help dental
                professionals buy, grow, and sell practices with confidence.
              </h1>
              <p className="home-hero-wrap__lead">
                Masterclasses, seminars, and charity events from the UK&apos;s leading
                dental practice brokers.
              </p>
              <div className="home-hero-wrap__actions">
                <Button href="/buyersmasterclass" variant="primary">
                  Explore Masterclass
                </Button>
                <Button href="/sellers-seminar" variant="outline-ink" className="!text-white !border-white/80 hover:!bg-white hover:!text-[var(--ink)]">
                  Exit Strategy Seminar
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <TrustStrip items={[...FTA_TRUST_STATS]} />

      <Section band>
        <Container>
          <SectionHead
            eyebrow="Programmes"
            title="Find the right event for you"
            subtitle="Whether you're buying your first practice, planning your exit, or supporting a great cause — we have an event built for your stage of the journey."
          />
          <div className="programme-grid programme-grid--3 mt-10">
            <ProgrammeCard
              title="Buyers Masterclass"
              description="A full-day course with the UK's leading dental brokers. By the end, you will be totally prepared to buy your dental practice — ahead of 99.9% of other buyers."
              href="/buyersmasterclass"
              image="cardMasterclass"
              imageAlt="Dental professionals learning at a masterclass"
            />
            <ProgrammeCard
              title="Ultimate Exit Strategy Seminar"
              description="An exclusive evening for practice owners planning their next steps. Expert-led insights on valuation, legal process, and retirement — with 2 hours CPD."
              href="/sellers-seminar"
              image="cardSeminar"
              imageAlt="Practice owners at an evening seminar"
            />
            <ProgrammeCard
              title="Charity Golf Day"
              description="Our annual golf day supporting Alternatives charity. A relaxed day on the course at Aldenham Golf & Country Club — register to play and make a difference."
              href="/golf-day"
              image="cardGolf"
              imageAlt="Golfers on a sunny fairway"
            />
          </div>
        </Container>
      </Section>

      <ImagePanel
        image="dentalPractice"
        imageAlt="Modern dental practice interior"
        eyebrow="Why FTA Events"
        title="Built for dental professionals, by dental market experts"
        band
        action={
          <Button href="/buyersmasterclass/about" variant="outline" showArrow className="mt-6">
            About Frank Taylor & Associates
          </Button>
        }
      >
        <p>
          Frank Taylor &amp; Associates has sold more dental practices than any other broker
          in the UK. Our events distil that expertise into practical, actionable sessions —
          whether you&apos;re buying your first practice or planning the perfect exit.
        </p>
      </ImagePanel>
    </>
  );
}
