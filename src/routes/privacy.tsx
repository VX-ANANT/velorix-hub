import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Privacy Policy | VeloRix Tournaments";
const DESCRIPTION =
  "How VeloRix Tournaments collects, uses and protects player data under India's DPDP Act 2023 across the Free Fire & BGMI tournament app and website.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/privacy",
      keywords: ROUTE_KEYWORDS.legal,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ),
      },
    ],
  }),
  component: PrivacyPolicy,
});
