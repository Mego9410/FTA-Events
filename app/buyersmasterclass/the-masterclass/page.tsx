import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Landmark,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Building2,
  Eye,
  FileSearch,
} from "lucide-react";
import { EventCard } from "@/components/cards/Cards";
import { BonusCard, TopicCard } from "@/components/cards/TopicCard";
import { Button } from "@/components/ui/Button";
import {
  PageHero,
  PhotoBreak,
  PricingPanel,
  SectionIntro,
  TrustStrip,
} from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { buildMetadata } from "@/lib/metadata";
import { MASTERCLASS_EVENTS, WIX_EVENTS } from "@/lib/wix-links";

export const metadata = buildMetadata({
  title: "The Masterclass",
  description:
    "Full curriculum for the Buying a Dental Practice Masterclass — 8 topics, 6 bonuses, 4 hours CPD.",
  path: "/buyersmasterclass/the-masterclass",
});

const TOPICS = [
  {
    n: 1,
    title: "Deciding what you want",
    desc: "We will cover all the key points you need to think about to ensure you get off to the right start. Knowing where you want to buy a practice and the type of practice you're looking for are just some of the considerations you will have to make as you start your search.",
    outcomes: [
      "Identify and better understand what type of practice you are looking to buy",
      "Adapt your practice search to suit your requirements",
      "Undertaken a comprehensive search for the right practice",
    ],
    icon: Target,
  },
  {
    n: 2,
    title: "Understanding a Profit & Loss statement, EBITDA & Reconstituted Net Profit",
    desc: "We will take a closer look at all the financial information you need to understand in the purchase process. It will encourage you to consider the things that you will need to know and understand as you step into the role of business owner.",
    outcomes: [
      "Identify and better understand all the financial information you need to know during your purchase",
      "Know what the different financial elements entail and how these affect a business",
    ],
    icon: TrendingUp,
  },
  {
    n: 3,
    title: "How to assess a sales prospectus",
    desc: "You will learn everything you need to know about assessing a sales prospectus. It will explore all the elements and the key information you should be looking for in a sales prospectus and highlight the questions you should be asking before you consider booking a viewing.",
    outcomes: [
      "Improve your knowledge and understanding the key components of a sales prospectus",
      "Understand the information that is presented to you",
      "Identify the essential questions you should be asking before moving forward",
    ],
    icon: FileSearch,
  },
  {
    n: 4,
    title: "The perfect practice viewing",
    desc: "This part of the day will give you all the tips and advice you need to make the most of a practice viewing and navigate your route to practice ownership.",
    outcomes: [
      "Build your skills and plug gaps in your knowledge",
      "Utilise different questioning techniques so you ask the right questions, at the right time",
    ],
    icon: Eye,
  },
  {
    n: 5,
    title: "Working out your budget",
    desc: "We will take you through all the steps to ensure you have an affordable budget for your circumstances. Knowing exactly what you can afford is essential in your search for the right practice.",
    outcomes: [
      "Effectively prioritise your budget and know exactly how much you can afford",
      "Adapt your practice search to match your budget",
    ],
    icon: Wallet,
  },
  {
    n: 6,
    title: "How to arrange finance",
    desc: "We will take a closer look at how to successfully arrange practice purchase finance from the banks in order to buy the practice of your dreams. It will look at what should be included in a funding proposal and how to ensure you are in a solid position.",
    outcomes: [
      "Understand what's involved in a successful funding application",
      "Understand what the banks are looking for and who best to approach",
    ],
    icon: Landmark,
  },
  {
    n: 7,
    title: "Running a successful practice",
    desc: "We will look at everything you need to know about running your practice and what you can expect as you step into the role of practice owner. It aims to give you a better understanding of the role you are about to undertake.",
    outcomes: [
      "Identify and better understand what it takes to run a successful practice",
      "Improve your business management skills",
    ],
    icon: Building2,
  },
  {
    n: 8,
    title: "Leadership",
    desc: "We will focus on the topic of Leadership — essential for those new to running a business and managing a team and will encourage you to look at your role as a manager and leader. This session will provide you with the skills you need to master the art of inspiring, motivating and leading a team so you can deliver your vision with passion.",
    outcomes: [
      "Understand the difference between being a leader and a manager",
      "Adapt your leadership style to different people in your team and your business as a whole",
      "Identify and better understand your business culture",
    ],
    icon: Users,
  },
] as const;

const BONUSES = [
  { title: "A comprehensive checklist to ensure you have 'the perfect viewing'", icon: ClipboardCheck },
  { title: "A Loan Calculator so you can determine your budget", icon: Calculator },
  { title: "A Cash Flow Forecast Template", icon: FileSpreadsheet },
  { title: "Guaranteed no fee for any finance arranged via our colleagues at FTA Finance.*", icon: Landmark },
  { title: "An FTA Journal to record your practice acquisition journey in real time.", icon: BookOpen },
  { title: "4 hours of CPD on completion of the day.", icon: GraduationCap },
] as const;

export default function TheMasterclassPage() {
  const event = MASTERCLASS_EVENTS[0];

  return (
    <>
      <PageHero
        image="masterclassAudience"
        eyebrow="Full curriculum"
        title="Buying a Dental Practice Masterclass"
        subtitle="Everything you need to be totally prepared to buy your dental practice — taught by the UK's leading dental brokers."
        size="tall"
      >
        <Button href="/buyersmasterclass/book-now" variant="primary">
          Book Now
        </Button>
      </PageHero>

      <TrustStrip
        items={[
          { value: "8", label: "Topics covered in one day" },
          { value: "6", label: "Exclusive bonuses included" },
          { value: "4 hrs", label: "CPD on completion" },
          { value: "£499", label: "Standard ticket (+ VAT)" },
        ]}
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="What you'll learn"
            title="Eight topics. One transformative day."
            subtitle="Hosted by our expert Masterclass Directors, the one-day course covers every stage of the buying journey — from your first search to stepping into practice ownership."
            center
          />
          <div className="grid-2">
            {TOPICS.slice(0, 4).map((topic) => (
              <TopicCard
                key={topic.n}
                number={topic.n}
                title={topic.title}
                description={topic.desc}
                outcomes={topic.outcomes}
                icon={topic.icon}
              />
            ))}
          </div>
        </Container>
      </Section>

      <PhotoBreak
        image="curriculumBreak"
        caption="From financial due diligence to leadership — we cover the full journey to practice ownership."
      />

      <Section band>
        <Container>
          <div className="grid-2">
            {TOPICS.slice(4).map((topic) => (
              <TopicCard
                key={topic.n}
                number={topic.n}
                title={topic.title}
                description={topic.desc}
                outcomes={topic.outcomes}
                icon={topic.icon}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Included free"
            title="Sign up today and you will also benefit from:"
            subtitle="Practical tools and templates you can use from the moment you leave the room."
            center
          />
          <div className="bonus-grid">
            {BONUSES.map((bonus, i) => (
              <BonusCard
                key={bonus.title}
                number={i + 1}
                title={bonus.title}
                icon={bonus.icon}
              />
            ))}
          </div>
          <p className="meta mt-8 max-w-[70ch] mx-auto text-center">
            * FTA Finance are an independent, commercial finance broker and will shape and
            tailor your funding proposal to ensure you are portrayed in the best possible
            light for a positive lending decision. This exclusive offer is valid for 12
            months from Masterclass start date and will save you on average £1,625* in
            fees.
          </p>
        </Container>
      </Section>

      <PricingPanel
        image="dentalPractice"
        title="Ready to join the top 0.1% of buyers?"
        price="£499 + VAT"
        priceNote="£249.50 + VAT for FTA Partner Members"
        action={
          <Button href="/buyersmasterclass/book-now" variant="primary" showArrow>
            View Dates & Book
          </Button>
        }
      >
        <p>
          Tickets available at a cost of £499 + VAT per person (£249.50 + VAT for FTA
          Partner Members). Per-event pricing tiers may also apply — see individual
          dates for Summer Saver and early-bird rates.
        </p>
        <p>
          <span className="cpd-pill">4 hours CPD included</span>
        </p>
      </PricingPanel>

      <Section band>
        <Container>
          <SectionIntro
            eyebrow="Next date"
            title="Upcoming events"
            subtitle="Secure your place at the next masterclass."
            center
          />
          <div className="event-list mx-auto">
            <EventCard
              title={event.title}
              dateLabel={event.dateLabel}
              venue={event.venue}
              wixUrl={WIX_EVENTS.masterclassBirmingham}
              buyLabel="Buy Tickets"
              timeLabel={event.timeLabel}
              address={event.address}
              image="masterclassHero"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
