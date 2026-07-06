import Image from "next/image";
import { FeatureCard } from "@/components/cards/Cards";
import { Button } from "@/components/ui/Button";
import {
  GoldCtaBand,
  ImagePanel,
  PageHero,
  TrustStrip,
} from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { IMAGES } from "@/lib/images";
import { buildMetadata } from "@/lib/metadata";
import { FTA_TRUST_STATS } from "@/lib/trust";

export const metadata = buildMetadata({
  title: "Buying a Dental Practice Masterclass",
  description:
    "A one-day masterclass with expert directors to prepare you to buy your dental practice with confidence.",
  path: "/buyersmasterclass",
});

const SKILLS = [
  "Find and buy the practice of your dreams.",
  "Stay one step ahead of the competition — you will know what the other 99.9% of potential buyers don't!",
  "Step successfully into practice ownership so you get it right from the start.",
  "Build a fulfilling and thriving career in dentistry.",
  "And much more…",
] as const;

export default function MasterclassHomePage() {
  return (
    <>
      <PageHero
        image="masterclassHero"
        eyebrow="One-day programme"
        title="Buying a Dental Practice Masterclass"
        subtitle="Are you ready to step into practice ownership?"
      >
        <Button href="/buyersmasterclass/book-now" variant="primary">
          Book Now
        </Button>
        <Button href="/buyersmasterclass/the-masterclass" variant="outline-ink" className="!text-white !border-white/70 hover:!bg-white hover:!text-[var(--ink)]">
          View Curriculum
        </Button>
      </PageHero>

      <TrustStrip items={[...FTA_TRUST_STATS]} />

      <Section>
        <Container>
          <div className="skills-panel">
            <div>
              <p className="eyebrow">For serious buyers</p>
              <h2 className="h2 mt-2">Put yourself in the top 0.1%</h2>
              <p className="mt-4 text-[var(--fg-2)] leading-relaxed">
                Are you serious about buying a dental practice? If you want to put yourself
                in the top 0.1% of buyers and buying a practice is your main priority, then
                this masterclass is for you.
              </p>
              <p className="mt-4 text-[var(--fg-2)] leading-relaxed">
                This isn&apos;t just a course about buying a practice. You&apos;ll gain access
                to course directors who are the very best in the business — with years of
                knowledge in the dental sales market and the business of dentistry.
              </p>
              <h3 className="h4 mt-8">You&apos;ll leave with the skills to:</h3>
              <div className="skills-panel__list mt-4">
                {SKILLS.map((skill) => (
                  <div key={skill} className="skills-panel__item">
                    <span className="skills-panel__bullet" aria-hidden />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="skills-panel__media">
              <Image
                src={IMAGES.masterclassWorkshop}
                alt="Professionals learning at a masterclass workshop"
                fill
                className="object-cover"
                sizes="(max-width: 980px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section band>
        <Container>
          <div className="grid-3">
            <FeatureCard number="01" title="One-Day Learning Programme">
              <p>
                By joining us on this one-day masterclass, you will learn everything you need
                to know to ensure you are totally prepared to reach your goal of practice
                ownership! The one-day programme covers everything from deciding what you
                want, understanding a Profit &amp; Loss and EBITDA, how to assess a sales
                prospectus, working out your budget, undertaking the perfect viewing,
                arranging finance, becoming a leader, running a successful practice from day
                one, and much more.
              </p>
            </FeatureCard>
            <FeatureCard number="02" title="Expert Knowledge & Advice">
              <p>
                Our directors really are the very best in the business. They have years of
                knowledge and experience in the dental sales market and understand all the
                challenges you will face along the way when buying a practice.
              </p>
            </FeatureCard>
            <FeatureCard number="03" title="Ongoing Support">
              <p>
                With this masterclass, you will have access to a wealth of information and
                tools to ensure a smooth and efficient start to your practice ownership
                journey.
              </p>
            </FeatureCard>
          </div>
        </Container>
      </Section>

      <ImagePanel
        image="handshake"
        imageAlt="Professional handshake closing a deal"
        eyebrow="Guidance"
        title="Step-by-step guidance from search to completion"
        reverse
      >
        <p>
          We offer all the advice and support you need to successfully buy a dental
          practice. You&apos;ll have access to a wealth of information and tools to ensure a
          smooth and efficient start to your practice ownership journey.
        </p>
        <p>
          Our team understands the unique challenges that come with buying a dental practice
          and will provide you with expert advice to overcome any hurdles and make informed
          decisions right from the very start.
        </p>
      </ImagePanel>

      <Section band>
        <Container>
          <div className="faq-duo">
            <div className="faq-duo__card reveal-up">
              <h3 className="h3">How is the masterclass delivered?</h3>
              <p className="mt-3 text-[var(--fg-2)]">
                The masterclass is delivered in one day and doesn&apos;t require any
                assessments or assignments, meaning that participants quickly gain
                actionable skills and knowledge.
              </p>
            </div>
            <div className="faq-duo__card reveal-up reveal-up-delay-1">
              <h3 className="h3">Who&apos;s the masterclass for?</h3>
              <p className="mt-3 text-[var(--fg-2)]">
                This masterclass is perfect for those who are serious about buying a dental
                practice and want to learn what they need to achieve this goal. It is
                specifically designed for those who are looking for advice from the experts.
              </p>
              <Button
                href="/buyersmasterclass/the-masterclass"
                variant="outline"
                showArrow
                className="mt-4"
              >
                Learn More
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <GoldCtaBand title="Ready to buy your dental practice?">
        <p>
          Join the next masterclass and learn everything the other 99.9% of buyers
          don&apos;t know.
        </p>
        <Button href="/buyersmasterclass/book-now" variant="dark">
          Book Now
        </Button>
      </GoldCtaBand>
    </>
  );
}
