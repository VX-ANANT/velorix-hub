import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE =
  "About VeloRix Tournaments — Free Fire India & Mobile Esports Platform";
const DESCRIPTION =
  "VeloRix Tournaments is an India-based skill-based esports platform for Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile. Learn who runs it and how fair play works.";

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/about`,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      keywords: ROUTE_KEYWORDS.about,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/about` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(aboutPageJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
    ],
  }),
  component: About,
});
