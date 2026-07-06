import { Flag, Gift, MapPin, Sun } from "lucide-react";
import Image from "next/image";
import { EventCard } from "@/components/cards/Cards";
import { Button } from "@/components/ui/Button";
import {
  GoldCtaBand,
  ImagePanel,
  InfoTile,
  InfoTileGrid,
  PageHero,
} from "@/components/sections/VisualSections";
import { Container, Section } from "@/components/sections/Section";
import { buildMetadata } from "@/lib/metadata";
import { ALTERNATIVES_LOGO } from "@/lib/links";
import { WIX_EVENTS } from "@/lib/wix-links";

export const metadata = buildMetadata({
  title: "Charity Golf Day",
  description:
    "Annual Charity Golf Day supporting Alternatives — Tuesday 15 September 2026 at Aldenham Golf & Country Club.",
  path: "/golf-day",
});

const GOLF_EVENT = {
  title: "Charity Golf Day",
  dateLabel: "Tue 15 Sept",
  venue: "Aldenham Golf Course & Country Club",
  timeLabel: "15 Sept 2026, 09:00 – 17:00",
  address:
    "Aldenham Golf Course & Country Club, Radlett, Watford WD25 8NN, UK",
  wixUrl: WIX_EVENTS.charityGolfDay,
};

function shareUrl(platform: "facebook" | "twitter" | "linkedin") {
  const url = encodeURIComponent(WIX_EVENTS.charityGolfDay);
  const text = encodeURIComponent(
    "Check out this event. Hope to see you there!",
  );
  switch (platform) {
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
    case "twitter":
      return `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
  }
}

export default function GolfDayPage() {
  return (
    <>
      <PageHero
        image="golfHero"
        eyebrow="Charity event"
        title="Charity Golf Day"
        subtitle="Join us for our annual Charity Golf Day supporting Alternatives (Pregnancy Crisis & Support Centre)."
        size="tall"
      >
        <Button href={WIX_EVENTS.charityGolfDay} variant="primary" external trackLabel="golf-day">
          Register to Play
        </Button>
        <div className="meta-row w-full">
          <span className="meta-item">
            <Sun size={20} strokeWidth={1.75} aria-hidden />
            Tuesday 15th September 2026
          </span>
          <span className="meta-item">
            <MapPin size={20} strokeWidth={1.75} aria-hidden />
            Aldenham Golf &amp; Country Club, Radlett
          </span>
        </div>
      </PageHero>

      <Section>
        <Container>
          <InfoTileGrid>
            <InfoTile title="Supporting">
              <div className="alternatives-logo">
                <Image
                  src={ALTERNATIVES_LOGO}
                  alt="Alternatives"
                  width={320}
                  height={64}
                  className="alternatives-logo__img"
                />
              </div>
              <p>Registered Charity Number: 1100024</p>
              <p className="mt-2">
                All proceeds support Alternatives — offering life-changing emotional and
                practical support to those experiencing pregnancy related challenges.
              </p>
            </InfoTile>
            <InfoTile
              icon={<Flag size={24} strokeWidth={1.75} />}
              title="On the day"
            >
              <ul className="bullet-list !pl-4 !gap-2">
                <li>Meet 09.30am at the Clubhouse</li>
                <li>First tee at 11.00am</li>
                <li>Clubhouse drinks &amp; prizes after the round</li>
              </ul>
            </InfoTile>
            <InfoTile
              icon={<Gift size={24} strokeWidth={1.75} />}
              title="Raffle & mulligans"
            >
              <p>Raffle tickets £5.00 per strip on the day.</p>
              <p className="mt-2">
                Mulligans £5 each (max 3 per person). Credit cards accepted on the day.
              </p>
            </InfoTile>
          </InfoTileGrid>
        </Container>
      </Section>

      <ImagePanel
        image="golfGreen"
        imageAlt="Golfer on a sunlit fairway"
        eyebrow="The course"
        title="A full day on the fairways"
        band
      >
        <p>
          Meet at the clubhouse from 9.30am before heading to the first tee at 11.00am.
          Enjoy a full round at Aldenham Golf &amp; Country Club, then return to the
          clubhouse for drinks, prizes, and our charity raffle.
        </p>
        <p>
          It&apos;s a relaxed, sociable day — perfect for raising funds for a cause that
          matters while enjoying one of Hertfordshire&apos;s finest courses.
        </p>
      </ImagePanel>

      <ImagePanel
        logoSrc={ALTERNATIVES_LOGO}
        imageAlt="Alternatives logo"
        eyebrow="Our charity partner"
        title="All proceeds to Alternatives"
        reverse
      >
        <p>
          Every penny raised goes directly to our charity partner Alternatives. Baby basket
          donations would be greatly appreciated on the day.
        </p>
        <p>
          Your entry helps provide emotional and practical support to families who need it
          most — thank you for playing your part.
        </p>
      </ImagePanel>

      <Section band>
        <Container>
          <div className="grid-2 items-start gap-12">
            <div>
              <h2 className="h2">Reserve your place</h2>
              <p className="mt-4 text-[var(--fg-2)]">
                Player entry is £80.00 plus a £2.00 ticket service fee. Secure your spot
                through our booking partner — places are limited.
              </p>
              <div className="share-row">
                <a
                  href={shareUrl("facebook")}
                  className="share-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on Facebook
                </a>
                <a
                  href={shareUrl("twitter")}
                  className="share-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on X
                </a>
                <a
                  href={shareUrl("linkedin")}
                  className="share-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Share on LinkedIn
                </a>
              </div>
            </div>
            <EventCard
              title={GOLF_EVENT.title}
              dateLabel={GOLF_EVENT.dateLabel}
              venue={GOLF_EVENT.venue}
              wixUrl={GOLF_EVENT.wixUrl}
              buyLabel="Register to Play"
              timeLabel={GOLF_EVENT.timeLabel}
              address={GOLF_EVENT.address}
              image="golfClubhouse"
            />
          </div>
        </Container>
      </Section>

      <GoldCtaBand title="Ready to tee off for a great cause?">
        <p>
          Join us on Tuesday 15 September 2026 at Aldenham Golf &amp; Country Club.
        </p>
        <Button href={WIX_EVENTS.charityGolfDay} variant="dark" external trackLabel="golf-day-cta">
          Register to Play
        </Button>
      </GoldCtaBand>
    </>
  );
}
