import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildTournamentEventsJsonLd } from "@/lib/tournamentEvents";
import { faqs } from "@/data/faqs";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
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

const webPageJsonLd = buildSpeakableWebPageJsonLd({
  name: TITLE,
  description: DESCRIPTION,
  path: "/",
  keywords:
    "Free Fire tournaments, Free Fire India esports, Free Fire MAX, BGMI tournaments, custom room scrims, UPI cash prizes",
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
