import { createFileRoute } from "@tanstack/react-router";
import Changelog from "@/pages/Changelog";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Changelog & APK Releases | VeloRix Tournaments";
const DESCRIPTION =
  "Release notes, updates, fixes and new Free Fire & BGMI esports features shipped to the VeloRix Tournaments Android app and website.";

export const Route = createFileRoute("/changelog")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/changelog",
      keywords: ROUTE_KEYWORDS.changelog,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/changelog` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Changelog", path: "/changelog" },
          ]),
        ),
      },
    ],
  }),
  component: Changelog,
});
