import { createFileRoute } from "@tanstack/react-router";
import DownloadPage from "@/pages/Download";
import { publicRelease } from "@/data/releases";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_OG_IMAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildEntityAboutList,
  buildRouteSeoLinks,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Download VeloRix APK – Free Fire & BGMI Tournaments";
const DESCRIPTION =
  "Download the free VeloRix Android APK (30.16 MB) for daily Free Fire, Free Fire India & BGMI custom room tournaments with UPI cash prizes. Install fast.";

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VeloRix Tournaments",
  applicationCategory: "GameApplication",
  operatingSystem: "Android 7.0+",
  softwareVersion: publicRelease.version,
  fileSize: publicRelease.sizeLabel,
  downloadUrl: `${SITE_URL}/download`,
  image: SITE_OG_IMAGE,
  inLanguage: SITE_LANGUAGE,
  keywords: ROUTE_KEYWORDS.download,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  about: buildEntityAboutList(["freeFire", "bgmi", "esports", "upi"]),
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to download and join Free Fire tournaments on VeloRix",
  description:
    "Install the official VeloRix Tournaments Android APK and register for daily Free Fire, Free Fire India and BGMI esports matches.",
  inLanguage: SITE_LANGUAGE,
  totalTime: "PT3M",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Download the VeloRix APK",
      text: "Open velorix-esports.tech/download on your Android phone and tap the official download button to get the 30.16 MB APK.",
      url: `${SITE_URL}/download`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Allow installation on Android",
      text: "When prompted by Android, allow installation from your browser for this single install and complete setup.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Create your esports profile",
      text: "Open the VeloRix app and enter your in-game name and Free Fire or BGMI UID.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Join a Free Fire or BGMI tournament",
      text: "Pick a daily custom room, Clash Squad or Battle Royale scrim, register, and receive the room ID and password inside the app before start time.",
    },
  ],
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Download APK", path: "/download" },
]);

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/download",
      keywords: ROUTE_KEYWORDS.download,
    }),
    links: buildRouteSeoLinks("/download"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(softwareJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(howToJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
    ],
  }),
  component: DownloadPage,
});
