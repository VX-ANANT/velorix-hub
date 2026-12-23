import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildTournamentEventsJsonLd } from "@/lib/tournamentEvents";
import { faqs } from "@/data/faqs";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_OG_IMAGE,
  SITE_URL,
  buildRouteSeoMeta,
  buildSpeakableWebPageJsonLd,
} from "@/lib/seo";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: SITE_LANGUAGE,
  about: [
    "Free Fire tournaments",
    "Free Fire India tournaments",
    "Free Fire esports",
    "Free Fire India esports",
    "BGMI tournaments",
  ],
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const TITLE =
  "Free Fire & Free Fire India Tournaments, Esports & Daily Scrims | VeloRix";
const DESCRIPTION =
  "Play daily Free Fire, Free Fire India, Free Fire MAX & BGMI tournaments and esports scrims. Get custom room ID and password inside the app and win skill-based cash prizes paid to UPI. Free Android APK.";

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "VeloRix Tournaments",
  alternateName: [
    "VeloRix",
    "VeloRix Free Fire tournament app",
    "VeloRix Free Fire India tournaments",
    "VeloRix Free Fire esports app",
    "VeloRix BGMI tournament app",
  ],
  applicationCategory: "GameApplication",
  genre: ["Esports", "Battle Royale", "Competitive Gaming"],
  operatingSystem: "Android 7.0+",
  inLanguage: SITE_LANGUAGE,
  url: `${SITE_URL}/`,
  downloadUrl: `${SITE_URL}/download`,
  image: SITE_OG_IMAGE,
  fileSize: "30.16 MB",
  softwareVersion: "V1-0.0-Dev build",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  keywords: ROUTE_KEYWORDS.home,
  about: [
    { "@type": "Thing", name: "Free Fire tournaments" },
    { "@type": "Thing", name: "Free Fire India esports" },
    { "@type": "Thing", name: "Free Fire MAX custom room scrims" },
    { "@type": "Thing", name: "BGMI tournaments India" },
  ],
  featureList: [
    "Daily Free Fire and Free Fire India tournaments",
    "Clash Squad 4v4 and Battle Royale custom room scrims",
    "BGMI and Call of Duty Mobile esports tournaments",
    "Custom room ID and password delivered inside the app",
    "Skill-based cash prizes paid via UPI",
    "Anti-cheat verification for every match result",
  ],
};

const webPageJsonLd = buildSpeakableWebPageJsonLd({
  name: TITLE,
  description: DESCRIPTION,
  path: "/",
  keywords: ROUTE_KEYWORDS.home,
  cssSelector: ["h1", "h2", "main p"],
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      keywords: ROUTE_KEYWORDS.home,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(appJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(webPageJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildTournamentEventsJsonLd()),
      },
    ],
  }),
  component: Index,
});
