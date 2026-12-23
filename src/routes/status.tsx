import { createFileRoute } from "@tanstack/react-router";
import StatusPage from "@/pages/Status";
import {
  ROUTE_KEYWORDS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Service Status | VeloRix Tournaments";
const DESCRIPTION =
  "Live health status of the VeloRix Free Fire & BGMI tournaments website, API, database and Android APK download service.";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/status",
      keywords: ROUTE_KEYWORDS.status,
    }),
    links: [{ rel: "canonical", href: `${SITE_URL}/status` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Status", path: "/status" },
          ]),
        ),
      },
    ],
  }),
  component: StatusPage,
});
