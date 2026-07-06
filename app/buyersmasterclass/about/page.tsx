import {
  ImagePanel,
  PageHero,
  TrustStrip,
} from "@/components/sections/VisualSections";
import { buildMetadata } from "@/lib/metadata";
import { FTA_TRUST_STATS } from "@/lib/trust";

export const metadata = buildMetadata({
  title: "About — Masterclass",
  description:
    "Frank Taylor & Associates — UK's leading dental sales broker with 35+ years of experience.",
  path: "/buyersmasterclass/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="officeEditorial"
        eyebrow="About"
        title="Dental Market Experts"
        subtitle="The UK's leading independent dental practice sales agency — guiding buyers and sellers since 1988."
        size="tall"
      />

      <TrustStrip items={[...FTA_TRUST_STATS]} />

      <ImagePanel
        image="handshake"
        imageAlt="Professional business meeting"
        eyebrow="Our track record"
        title="Unrivalled experience in the UK dental market"
      >
        <p className="lead font-semibold text-[var(--fg-1)]">
          Frank Taylor &amp; Associates specialises in practice valuations, sales,
          purchases and business improvement consultancy services for dental professionals
          in England and Wales. We have been involved in the sale and valuation of
          thousands of dental practices nationwide and have a depth of experience that is
          unrivalled in the UK, having sold over £2.5 billion of dental practices and
          helped thousands of buyers step on to the practice ownership ladder.
        </p>
        <p>
          We have completed on more dental practice sales than any other sales broker in
          the UK and have been recognised as the UK&apos;s leading dental sales broker for
          the past 35+ years and our numerous prestigious awards are testament to this.
        </p>
        <p className="font-semibold text-[var(--fg-1)]">
          Our mission is to work alongside you and provide all the support you need to
          successfully buy a dental practice.
        </p>
      </ImagePanel>

      <ImagePanel
        image="dentalChair"
        imageAlt="Modern dental practice treatment room"
        eyebrow="Your journey"
        title="From associate to practice owner"
        reverse
        band
      >
        <p>
          Buying a dental practice is one of the most significant decisions of your career.
          Our masterclass gives you the knowledge, tools, and confidence to navigate every
          step — backed by the team that has helped more buyers than anyone else in the UK.
        </p>
      </ImagePanel>
    </>
  );
}
