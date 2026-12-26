import { createFileRoute } from "@tanstack/react-router";
import HelpCenter from "@/pages/HelpCenter";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
  buildSpeakableWebPageJsonLd,
} from "@/lib/seo";

const TITLE = "Help Center – Free Fire & BGMI Tournaments | VeloRix";
const DESCRIPTION =
  "Get answers on joining Free Fire & BGMI tournaments, custom room IDs, UPI payouts, anti-cheat rules, refunds, and VeloRix Android APK setup.";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/help",
      keywords: ROUTE_KEYWORDS.help,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/help` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildSpeakableWebPageJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            path: "/help",
            keywords: ROUTE_KEYWORDS.help,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Help Center", path: "/help" },
          ]),
        ),
      },
    ],
  }),
  component: HelpCenter,
});
