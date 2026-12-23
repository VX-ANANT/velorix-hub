import { createFileRoute } from "@tanstack/react-router";
import CookiePolicy from "@/pages/CookiePolicy";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Cookie Policy | VeloRix Tournaments";
const DESCRIPTION =
  "Which cookies VeloRix Tournaments uses, what they do and how to control them on our Free Fire & BGMI esports tournament website.";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/cookies",
      keywords: ROUTE_KEYWORDS.legal,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/cookies` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Cookie Policy", path: "/cookies" },
          ]),
        ),
      },
    ],
  }),
  component: CookiePolicy,
});
