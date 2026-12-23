import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Contact VeloRix Tournaments — Support & Esports Partnerships";
const DESCRIPTION =
  "Reach VeloRix Tournaments for Free Fire and BGMI tournament support, UPI payout help, esports partnerships, community tournaments and press inquiries in India.";

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}/contact`,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/contact",
      keywords: ROUTE_KEYWORDS.contact,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(contactPageJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ),
      },
    ],
  }),
  component: Contact,
});
