import { QuoteCard } from "@/components/cards/Cards";
import {
  FeaturedQuote,
  GoldCtaBand,
  PageHero,
} from "@/components/sections/VisualSections";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/sections/Section";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Testimonials",
  description: "What attendees say about the Buying a Dental Practice Masterclass.",
  path: "/buyersmasterclass/testimonials",
});

const FEATURED = {
  quote:
    "Andy and Chris make a fantastic duo. They are down to earth and experienced. A great day.",
};

const QUOTES = [
  {
    quote:
      "Great day spent with FTA in Birmingham at their 'buying a dental practice' course. Very useful and informative. Looking forward to the journey ahead.",
  },
  { quote: "Excellent and informative day on the buying masterclass!" },
  {
    quote:
      "Very insightful as an associate, easy to understand and a great first course to practice ownership.",
  },
  {
    quote:
      "Speakers were very engaging and informative. Covered good information, especially with regards to numbers and finance.",
  },
  {
    quote:
      "This is a wonderful course for someone looking to buy a practice and lacking motivation and confidence due to a lot of confusions. I would recommend this to anyone.",
  },
  {
    quote: "Andy and Chris were fantastic at explaining everything, and very engaging!",
  },
  {
    quote:
      "Fantastic and insightful course. Breaking down seemingly complex concepts into information that is no longer intimidating.",
  },
  {
    quote:
      "Great experience having a 1 to 1 consultation with Chris Strevens who was very well prepared and gave me valuable advice and guidance to start my exciting journey.",
    attribution: "Safa Somi",
  },
] as const;

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        image="teamCollaboration"
        eyebrow="Social proof"
        title="Our testimonials speak for themselves…"
        subtitle="Hear from dental professionals who have attended the Buying a Dental Practice Masterclass."
        align="center"
      />

      <Section>
        <Container>
          <FeaturedQuote quote={FEATURED.quote} />
          <div className="quote-grid">
            {QUOTES.map((q) => (
              <QuoteCard
                key={q.quote.slice(0, 40)}
                quote={q.quote}
                attribution={"attribution" in q ? q.attribution : undefined}
              />
            ))}
          </div>
        </Container>
      </Section>

      <GoldCtaBand title="Join the next masterclass">
        <p>See why attendees recommend us. Book your place today.</p>
        <Button href="/buyersmasterclass/book-now" variant="dark">
          Book Now
        </Button>
      </GoldCtaBand>
    </>
  );
}
