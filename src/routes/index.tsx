import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { buildTournamentEventsJsonLd } from "@/lib/tournamentEvents";
import { faqs } from "@/data/faqs";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildHowToJsonLd,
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

const TITLE = "Free Fire & BGMI Tournaments, Daily Scrims | VeloRix India";
const DESCRIPTION =
  "Join daily Free Fire, Free Fire India, MAX & BGMI tournaments and scrims on VeloRix. Get room IDs in-app and win UPI cash prizes. Download free APK today.";

const webPageJsonLd = buildSpeakableWebPageJsonLd({
  name: TITLE,
  description: DESCRIPTION,
  path: "/",
  keywords:
    "Free Fire tournaments, Free Fire India esports, Free Fire MAX, BGMI tournaments, custom room scrims, UPI cash prizes",
  cssSelector: ["h1", "h2", "main p"],
});

const howToJsonLd = buildHowToJsonLd({
  name: "How to join Free Fire & BGMI tournaments on VeloRix",
  description:
    "Four steps from downloading the VeloRix Android APK to joining your first custom room match.",
  totalTime: "PT5M",
  steps: [
    {
      name: "Grab the APK",
      text: "Free 30.16 MB download for Android 7.0+, straight from the official site.",
      path: "/download",
    },
    {
      name: "Install and open",
      text: "Allow installs from this source, tap install, and you're in. No extra setup screens.",
    },
    {
      name: "Make your account",
      text: "Pick a name and username. Paid tournaments are for players 18 and up.",
    },
    {
      name: "Join a room",
      text: "Register for a BGMI or Free Fire daily room, get the room ID in the app, and play for cash.",
    },
  ],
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
      { type: "application/ld+json", children: JSON.stringify(howToJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildTournamentEventsJsonLd()),
      },
    ],
  }),
  component: Index,
});
