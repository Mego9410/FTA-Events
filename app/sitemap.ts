import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

const ROUTES = [
  "/",
  "/golf-day",
  "/buyersmasterclass",
  "/buyersmasterclass/about",
  "/buyersmasterclass/the-masterclass",
  "/buyersmasterclass/directors",
  "/buyersmasterclass/testimonials",
  "/buyersmasterclass/book-now",
  "/sellers-seminar",
  "/sellers-seminar/book-now",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
}
