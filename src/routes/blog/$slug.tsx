import { createFileRoute } from "@tanstack/react-router";
import BlogPost from "@/pages/BlogPost";
import { blogPosts } from "@/data/blogPosts";
import {
  ROUTE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_OG_IMAGE,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRouteSeoMeta,
} from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    const path = `/blog/${params.slug}`;
    const url = `${SITE_URL}${path}`;
    if (!post) {
      return {
        meta: [
          { title: "Article not found | VeloRix Blog" },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }
    const title = `${post.title} | VeloRix Blog`;
    const keywords = [
      post.tag.toLowerCase(),
      "Free Fire",
      "Free Fire tournaments",
      "Free Fire India",
      "Free Fire esports",
      "Free Fire India esports",
      ROUTE_KEYWORDS.blog,
    ].join(", ");

    const articleJsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      articleSection: post.tag,
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      inLanguage: SITE_LANGUAGE,
      keywords,
      image: SITE_OG_IMAGE,
      mainEntityOfPage: url,
      author: {
        "@type": "Organization",
        name: post.author,
        url: `${SITE_URL}/about`,
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "article p"],
      },
    };

    const breadcrumbJsonLd = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title },
    ]);

    return {
      meta: [
        ...buildRouteSeoMeta({
          title,
          description: post.excerpt,
          path,
          keywords,
          type: "article",
        }),
        { property: "article:published_time", content: post.isoDate },
        { property: "article:modified_time", content: post.isoDate },
        { property: "article:author", content: post.author },
        { property: "article:section", content: post.tag },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleJsonLd) },
        { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
      ],
    };
  },
  component: BlogPost,
});
