import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildEntityAboutList,
  buildRouteSeoLinks,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "About VeloRix – Free Fire & BGMI Esports Platform";
const DESCRIPTION =
  "Learn how VeloRix Tournaments runs fair, skill-based Free Fire, Free Fire India & BGMI esports tournaments across India with anti-cheat verification.";

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/about`,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  about: buildEntityAboutList(["freeFire", "bgmi", "codm", "esports", "upi"]),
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
    links: buildRouteSeoLinks("/about"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(aboutPageJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
    ],
  }),
  component: About,
});
