import { createFileRoute } from "@tanstack/react-router";
import RefundPolicy from "@/pages/RefundPolicy";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Refund & Cancellation Policy | VeloRix Tournaments";
const DESCRIPTION =
  "VeloRix Tournaments refund and cancellation rules for Free Fire & BGMI entry fees, cancelled matches and UPI wallet payouts, plus Grievance Officer contact details for India.";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/refunds",
      keywords: ROUTE_KEYWORDS.legal,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/refunds` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Refund Policy", path: "/refunds" },
          ]),
        ),
      },
    ],
  }),
  component: RefundPolicy,
});
