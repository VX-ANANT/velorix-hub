import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";
import { blogPosts } from "@/data/blogPosts";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

const TITLE =
  "Free Fire & BGMI Esports Blog — Tournament Guides & Tips | VeloRix";
const DESCRIPTION =
  "Guides on Free Fire sensitivity, Free Fire India esports, Clash Squad strategy, BGMI rotations, tournament formats, anti-cheat and building a competitive squad from the VeloRix esports desk.";

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "VeloRix Esports Blog",
  description: DESCRIPTION,
  url: `${SITE_URL}/blog`,
  inLanguage: SITE_LANGUAGE,
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: blogPosts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.isoDate,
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
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(blogJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
    ],
  }),
  component: Blog,
});
