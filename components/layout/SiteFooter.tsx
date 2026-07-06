import Link from "next/link";
import Image from "next/image";
import { FOOTER_TAGLINE, SOCIAL_LINKS } from "@/lib/links";

const FOOTER_COLS = [
  {
    head: "Events",
    links: [
      { label: "Home", href: "/" },
      { label: "Masterclass", href: "/buyersmasterclass" },
      { label: "Seminar", href: "/sellers-seminar" },
      { label: "Golf Day", href: "/golf-day" },
    ],
  },
  {
    head: "Masterclass",
    links: [
      { label: "About", href: "/buyersmasterclass/about" },
      { label: "The Masterclass", href: "/buyersmasterclass/the-masterclass" },
      { label: "Directors", href: "/buyersmasterclass/directors" },
      { label: "Book Now", href: "/buyersmasterclass/book-now" },
    ],
  },
  {
    head: "Company",
    links: [
      {
        label: "FTA Main Website",
        href: "https://www.ft-associates.com",
        external: true,
      },
      { label: "Contact", href: "#contact" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/">
            <Image
              src="/assets/logo.png"
              alt="Frank Taylor & Associates"
              width={180}
              height={48}
              className="footer-logo"
            />
          </Link>
          <p className="footer-tagline">{FOOTER_TAGLINE}</p>
          <div className="footer-social">
            {(Object.keys(SOCIAL_LINKS) as Array<keyof typeof SOCIAL_LINKS>).map(
              (name) => (
                <a
                  key={name}
                  href={SOCIAL_LINKS[name]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Image
                    src={`/assets/icons/${name}-white-yellow-circle-icon.svg`}
                    alt=""
                    width={38}
                    height={38}
                  />
                </a>
              ),
            )}
          </div>
        </div>
        <div className="footer-cols">
          {FOOTER_COLS.map((col) => (
            <div key={col.head}>
              <p className="footer-col-head">{col.head}</p>
              {col.links.map((link) =>
                "external" in link && link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className="footer-link">
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="meta">
          © {new Date().getFullYear()} Frank Taylor & Associates. All rights reserved.
        </p>
        <a href="#top" className="back-top" aria-label="Back to top">
          <Image
            src="/assets/icons/right-white-yellow-circle-arrow.svg"
            alt=""
            width={36}
            height={36}
            className="rotate-[-90deg]"
          />
        </a>
      </div>
    </footer>
  );
}
