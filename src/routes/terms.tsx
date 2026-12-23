import { createFileRoute } from "@tanstack/react-router";
import TermsOfService from "@/pages/TermsOfService";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Terms of Service | VeloRix Tournaments";
const DESCRIPTION =
  "The rules for using VeloRix Tournaments, Free Fire & BGMI tournament participation, fair play, UPI payouts and account conduct in India.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/terms",
      keywords: ROUTE_KEYWORDS.legal,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]),
        ),
      },
    ],
  }),
  component: TermsOfService,
});
