import { Calendar, Clock, MapPin } from "lucide-react";
import { ExpertCard, FeatureCard } from "@/components/cards/Cards";
import { Button } from "@/components/ui/Button";
import {
  GoldCtaBand,
  ImagePanel,
  PageHero,
  SectionIntro,
  TrustStrip,
} from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { CHARITY_WELLS_ON_WHEELS } from "@/lib/links";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "The Ultimate Exit Strategy Seminar",
  description:
    "An evening seminar for practice owners planning their perfect exit — 2 hours CPD, £25 per ticket.",
  path: "/sellers-seminar",
});

const EXPERTS = [
  {
    name: "Andy Acton",
    initials: "AA",
    role: "Director, Frank Taylor & Associates",
    bio: "Leading UK dental broker with decades of experience guiding practice owners through successful sales.",
  },
  {
    name: "Chris Strevens",
    initials: "CS",
    role: "Director, Frank Taylor & Associates",
    bio: "Recognised expert in dental valuation and practice finance, presenting UK-wide on sales and finance.",
  },
  {
    name: "Adam Brookbanks",
    initials: "AB",
    role: "Managing Director, FTA Financial & Wealth Management",
    bio: "Specialist in personal finance and wealth planning for dental professionals approaching retirement.",
  },
  {
    name: "Ray Goodman",
    initials: "RG",
    role: "Partner, Acuity Law",
    bio: "Experienced legal adviser on dental practice transactions, NHS contracts, and deal completion.",
  },
] as const;

const LEARN_SECTIONS = [
  {
    title: "Planning for a Sale",
    bullets: [
      "Understand the current dental market landscape and what buyers are looking for",
      "Discover how your practice could be valued in 2026 and what drives value up or down",
      "Learn how to position your practice to attract the right buyers",
      "Explore proven strategies to enhance value before sale",
    ],
  },
  {
    title: "The Legal Process",
    bullets: [
      "Prepare early for a smooth, stress-free transaction",
      "Understand the role of property in deal structure",
      "Navigate the transfer of NHS contracts with expert guidance",
      "Know what to expect from due diligence and completion",
    ],
  },
  {
    title: "Supporting Your Move into Retirement",
    bullets: [
      "Plan your personal finances for a comfortable and confident transition",
      "Understand why timing matters when exiting",
      "Explore financial solutions tailored to your next phase of life",
      "Learn how to protect and grow your wealth post-sale",
    ],
  },
] as const;

export default function SellersSeminarPage() {
  return (
    <>
      <PageHero
        image="seminarHero"
        eyebrow="Evening seminar"
        title="The Ultimate Exit Strategy Seminar"
        subtitle="Plan your perfect exit – with confidence, clarity, and control."
        size="tall"
      >
        <Button href="/sellers-seminar/book-now" variant="primary">
          Reserve Your Seat Now
        </Button>
        <div className="meta-row w-full">
          <span className="meta-item">
            <Calendar size={20} strokeWidth={1.75} aria-hidden />
            Thursday 10th September 2026
          </span>
          <span className="meta-item">
            <MapPin size={20} strokeWidth={1.75} aria-hidden />
            Birmingham
          </span>
          <span className="meta-item">
            <Clock size={20} strokeWidth={1.75} aria-hidden />
            6.30pm – 9.30pm
          </span>
        </div>
      </PageHero>

      <TrustStrip
        items={[
          { value: "£25", label: "Per ticket — charity donation" },
          { value: "2 hrs", label: "CPD included" },
          { value: "4", label: "Expert speakers" },
          { value: "Limited", label: "Seats for personal advice" },
        ]}
      />

      <Section>
        <Container className="max-w-[70ch]">
          <h2 className="h2">Considering your next steps as a practice owner?</h2>
          <p className="mt-4">
            Whether you&apos;re planning for retirement or simply exploring what&apos;s
            next, understanding how and when to exit your dental practice is essential.
          </p>
          <p className="mt-4">
            This seminar gives you a clear, expert-led roadmap to prepare, plan, and profit
            when the time comes.
          </p>
          <p className="mt-4">
            Led by industry experts from Frank Taylor &amp; Associates, you&apos;ll gain
            practical, actionable insights, not theory, designed to help you make the
            smartest decisions about your future.
          </p>
        </Container>
      </Section>

      <Section band>
        <Container>
          <h2 className="h2 mb-8">What you&apos;ll learn</h2>
          <div className="grid-3">
            {LEARN_SECTIONS.map((section) => (
              <FeatureCard key={section.title} title={section.title}>
                <ul className="bullet-list !pl-4">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </FeatureCard>
            ))}
          </div>
        </Container>
      </Section>

      <ImagePanel
        image="seminarNetworking"
        imageAlt="Professionals networking at an evening event"
        eyebrow="Expert-led"
        title="Meet the experts"
      >
        <p>
          Andy Acton, Chris Strevens, Adam Brookbanks, and Ray Goodman bring decades of
          combined experience in dental sales, finance, and legal completion — all in one
          room for an intimate evening designed around your questions.
        </p>
        <Button href="/sellers-seminar/book-now" variant="primary" className="mt-4">
          Book Now
        </Button>
      </ImagePanel>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Your panel"
            title="Meet the experts"
            subtitle="Four specialists covering sales, finance, and legal — everything you need to plan your perfect exit."
            center
          />
          <div className="grid-2 mt-4">
            {EXPERTS.map((e) => (
              <ExpertCard
                key={e.name}
                name={e.name}
                initials={e.initials}
                role={e.role}
                bio={e.bio}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section band>
        <Container>
          <h2 className="h2">Why attend</h2>
          <p className="pull-quote">
            &ldquo;Knowledge is power — especially when planning your future.&rdquo;
          </p>
          <ul className="bullet-list max-w-[60ch]">
            <li>
              Gain insider insights directly from the UK&apos;s leading dental brokers and
              financial specialists
            </li>
            <li>Understand the timeline and key decisions that shape your sale</li>
            <li>Learn how to avoid common mistakes that cost owners time and money</li>
            <li>Leave with a clear action plan for your ideal exit</li>
          </ul>
        </Container>
      </Section>

      <GoldCtaBand title="Ready to start planning your perfect exit?">
        <p>
          Seats are strictly limited to ensure personal interaction and tailored advice.
          Reserve your place today and take control of your next chapter.
        </p>
        <p className="mt-4">
          <span className="cpd-pill">Earn 2 hours of CPD</span>
        </p>
        <p className="mt-4 font-semibold text-[var(--ink)]">
          Pay just £25.00 per ticket — all proceeds will be donated directly to the{" "}
          <a
            href={CHARITY_WELLS_ON_WHEELS}
            className="underline font-bold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wells on Wheels
          </a>{" "}
          charity.
        </p>
        <Button href="/sellers-seminar/book-now" variant="dark">
          Book Now
        </Button>
      </GoldCtaBand>
    </>
  );
}
