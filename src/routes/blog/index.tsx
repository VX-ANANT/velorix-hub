import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";
import { blogPosts } from "@/data/blogPosts";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildEntityAboutList,
  buildRouteSeoLinks,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE = "Free Fire & BGMI Esports Blog – Guides & Tips | VeloRix";
const DESCRIPTION =
  "Read Free Fire sensitivity guides, Clash Squad tactics, BGMI rotations, anti-cheat breakdowns, and tournament tips from the VeloRix esports desk.";

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "VeloRix Esports Blog",
  description: DESCRIPTION,
  url: `${SITE_URL}/blog`,
  inLanguage: SITE_LANGUAGE,
  publisher: { "@id": `${SITE_URL}/#organization` },
  about: buildEntityAboutList(["freeFire", "bgmi", "esports"]),
  blogPost: blogPosts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.isoDate,
    url: `${SITE_URL}/blog/${p.slug}`,
  })),
};

const blogItemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "VeloRix Free Fire & BGMI Esports Guides",
  itemListElement: blogPosts.map((p, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
  })),
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: buildRouteSeoMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/blog",
      keywords: ROUTE_KEYWORDS.blog,
    }),
    links: buildRouteSeoLinks("/blog"),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(blogJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(blogItemListJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
    ],
  }),
  component: Blog,
});
