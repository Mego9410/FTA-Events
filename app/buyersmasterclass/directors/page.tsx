import { EventCard } from "@/components/cards/Cards";
import {
  DirectorShowcase,
  GoldCtaBand,
  PageHero,
  SectionIntro,
} from "@/components/sections/VisualSections";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/sections/Section";
import { buildMetadata } from "@/lib/metadata";
import { MASTERCLASS_EVENTS, WIX_EVENTS } from "@/lib/wix-links";

export const metadata = buildMetadata({
  title: "Masterclass Directors",
  description:
    "Meet Andy Acton and Chris Strevens — masterclass directors with decades of dental sales experience.",
  path: "/buyersmasterclass/directors",
});

const DIRECTORS = [
  {
    name: "Andy Acton",
    initials: "AA",
    role: "Director & Co-owner — Frank Taylor & Associates",
    bio: "Andy Acton is a serial entrepreneur developing the FTA group of companies, a full range of business services for the dental profession. Andy has been involved in the business of dentistry for over 30 years and is the director and co-owner of Frank Taylor & Associates, FTA Finance, FTA Financial & Wealth Management, and FTA Media and was one of the founding directors/owners of FTA Law. Andy is a sought after public speaker covering topics including leadership, management, marketing and the value of dental practices.",
    image: "leadership" as const,
  },
  {
    name: "Chris Strevens",
    initials: "CS",
    role: "Director & Co-owner — Frank Taylor & Associates",
    bio: "Chris Strevens is a director and co-owner of Frank Taylor & Associates and other companies within the FTA Group (FTA Finance, FTA Financial & Wealth Management, and FTA Media) and was one of the founding directors/owners of FTA Law. Chris set up a dental unit for a bank and has assisted other banks entering the dental market. He is a recognised expert in dental valuation and practice finance and has a wealth of experience within the sector. Chris also writes articles and presents at lectures UK wide on a range of topics from finance to sales.",
    image: "financeDesk" as const,
  },
] as const;

export default function DirectorsPage() {
  const event = MASTERCLASS_EVENTS[0];

  return (
    <>
      <PageHero
        image="dentalTeam"
        eyebrow="Your guides"
        title="Masterclass Directors"
        subtitle="Our masterclass directors have visited and assessed thousands of dental practices across the UK and will be sharing all the golden tips you need as you prepare to buy a dental practice."
        size="tall"
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="The team"
            title="Learn from the UK's leading dental brokers"
            subtitle="Andy and Chris have guided thousands of buyers onto the practice ownership ladder. This is your chance to learn directly from them."
            center
          />
          {DIRECTORS.map((d, i) => (
            <DirectorShowcase
              key={d.name}
              name={d.name}
              initials={d.initials}
              role={d.role}
              bio={d.bio}
              image={d.image}
              reverse={i % 2 === 1}
            />
          ))}
        </Container>
      </Section>

      <Section band>
        <Container>
          <SectionIntro
            eyebrow="Next date"
            title="Book your place"
            subtitle="Join Andy and Chris at the next masterclass."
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
              image="masterclassAudience"
            />
          </div>
        </Container>
      </Section>

      <GoldCtaBand title="Learn from the best in the business">
        <p>Spaces are limited. Secure your seat at the next masterclass.</p>
        <Button href="/buyersmasterclass/book-now" variant="dark">
          Book Now
        </Button>
      </GoldCtaBand>
    </>
  );
}
