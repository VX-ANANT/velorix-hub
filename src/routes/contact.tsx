import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoLinks,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Contact VeloRix – Support & Esports Partnerships";
const DESCRIPTION =
  "Contact VeloRix Tournaments for Free Fire & BGMI player support, UPI payout help, college events, sponsorships, and grievance resolution in India.";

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
    links: buildRouteSeoLinks("/contact"),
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
