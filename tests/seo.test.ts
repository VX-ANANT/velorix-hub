import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  ALL_SEO_KEYWORDS,
  CORE_ENTITIES,
  ORGANIZATION_KNOWS_ABOUT,
  ROUTE_KEYWORDS,
  SITE_KEYWORDS_META,
  SITE_OG_IMAGE,
  buildBreadcrumbJsonLd,
  buildEntityAboutList,
  buildHowToJsonLd,
  buildRouteSeoLinks,
  buildRouteSeoMeta,
  buildSpeakableWebPageJsonLd,
} from "../src/lib/seo";
import { faqs } from "../src/data/faqs";
import { buildTournamentEventsJsonLd } from "../src/lib/tournamentEvents";
import { MCP_WELL_KNOWN_MANIFEST } from "../src/lib/mcp/manifest";

const root = resolve(__dirname, "..");
const read = (p: string) => readFileSync(resolve(root, p), "utf8");

describe("SEO, GEO, AEO & Free Fire keyword coverage", () => {
  it("covers all core requested Free Fire, India, tournament, and esports phrases", () => {
    const lower = SITE_KEYWORDS_META.toLowerCase();
    for (const phrase of [
      "free fire",
      "free fire tournaments",
      "free fire india tournaments",
      "free fire esports",
      "free fire india esports",
      "free fire max",
      "clash squad",
      "custom room",
      "daily scrims",
      "upi",
      "lone wolf",
      "t3 scrims",
      "per kill prize",
      "instant withdrawal",
      "free fire tournament kaise khele",
      "फ्री फायर टूर्नामेंट",
      "2gb ram",
    ]) {
      expect(lower, `missing keyword: ${phrase}`).toContain(phrase);
    }
    expect(new Set(ALL_SEO_KEYWORDS).size).toBe(ALL_SEO_KEYWORDS.length);
    expect(ALL_SEO_KEYWORDS.length).toBeGreaterThan(130);
    expect(ORGANIZATION_KNOWS_ABOUT.length).toBeGreaterThanOrEqual(20);
  });

  it("builds complete OpenGraph, Twitter, canonical, and robots meta tags", () => {
    const meta = buildRouteSeoMeta({
      title: "Test Title",
      description: "Test description for Free Fire India tournaments.",
      path: "/download",
      keywords: ROUTE_KEYWORDS.download,
    });
    const byKey = new Map<string, string>();
    for (const tag of meta) {
      if ("title" in tag && tag.title) byKey.set("title", tag.title);
      if ("name" in tag && tag.name && "content" in tag && tag.content)
        byKey.set(tag.name, tag.content);
      if ("property" in tag && tag.property && "content" in tag && tag.content)
        byKey.set(tag.property, tag.content);
    }
    for (const key of [
      "title",
      "description",
      "keywords",
      "robots",
      "og:type",
      "og:site_name",
      "og:locale",
      "og:locale:alternate",
      "og:url",
      "og:title",
      "og:description",
      "og:image",
      "og:image:type",
      "og:image:width",
      "og:image:height",
      "og:image:alt",
      "twitter:card",
      "twitter:site",
      "twitter:creator",
      "twitter:title",
      "twitter:description",
      "twitter:image",
      "twitter:image:alt",
    ]) {
      expect(byKey.get(key), `missing meta: ${key}`).toBeTruthy();
    }
    expect(byKey.get("og:url")).toBe("https://velorix-esports.tech/download");
    expect(byKey.get("og:image")).toBe(SITE_OG_IMAGE);
  });

  it("builds valid BreadcrumbList and speakable WebPage schemas", () => {
    const bc = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Download", path: "/download" },
    ]);
    expect(bc["@type"]).toBe("BreadcrumbList");
    expect(bc.itemListElement).toHaveLength(2);
    expect(bc.itemListElement[1].item).toBe(
      "https://velorix-esports.tech/download",
    );

    const wp = buildSpeakableWebPageJsonLd({
      name: "Home",
      description: "Desc",
      path: "/",
    });
    expect(wp["@type"]).toBe("WebPage");
    expect(wp.speakable["@type"]).toBe("SpeakableSpecification");

    const howTo = buildHowToJsonLd({
      name: "How to join Free Fire tournaments",
      description: "Quick 2-step guide.",
      steps: [
        { name: "Download APK", text: "Grab the Android APK.", path: "/download" },
        { name: "Join room", text: "Enter room ID in app." },
      ],
    });
    expect(howTo["@type"]).toBe("HowTo");
    expect(howTo.step).toHaveLength(2);
    expect(howTo.step[0].url).toBe("https://velorix-esports.tech/download");
  });

  it("uses valid og-image.jpg (not broken .png) in SportsEvent JSON-LD", () => {
    expect(existsSync(resolve(root, "public/og-image.jpg"))).toBe(true);
    const events = buildTournamentEventsJsonLd();
    expect(events.itemListElement.length).toBeGreaterThanOrEqual(4);
    for (const entry of events.itemListElement) {
      expect(entry.item.image).toBe(
        "https://velorix-esports.tech/og-image.jpg",
      );
      expect(entry.item.keywords).toBeTruthy();
      expect(entry.item.organizer["@id"]).toBe(
        "https://velorix-esports.tech/#organization",
      );
    }
  });

  it("keeps robots.txt, sitemap.xml, manifest.webmanifest, llms.txt, and md mirrors aligned", () => {
    const robots = read("public/robots.txt");
    expect(robots).toContain("Disallow: /vx-control");
    expect(robots).toContain("Disallow: /crew");
    expect(robots).toContain("Disallow: /error/");
    expect(robots).toContain(
      "Sitemap: https://velorix-esports.tech/sitemap.xml",
    );

    const sitemap = read("public/sitemap.xml");
    expect(sitemap).toContain("xmlns:image=");
    expect(sitemap).toContain("https://velorix-esports.tech/og-image.jpg");

    const manifest = JSON.parse(read("public/manifest.webmanifest"));
    expect(manifest.lang).toBe("en-IN");
    expect(manifest.name).toContain("Free Fire");

    expect(read("public/llms.txt").toLowerCase()).toContain("free fire india");
    expect(read("public/llms-full.txt").toLowerCase()).toContain(
      "free fire india esports",
    );
    expect(read("public/ai.txt").toLowerCase()).toContain(
      "free fire india esports",
    );
    expect(JSON.stringify(MCP_WELL_KNOWN_MANIFEST).toLowerCase()).toContain(
      "free fire india esports",
    );
    expect(read("public/md/download.md")).toContain("30.16 MB");
    expect(read("public/md/index.md")).toContain("30.16 MB");
    expect(read("public/md/about.md")).toContain("30.16 MB");
    expect(read("public/md/features.md")).toContain("30.16 MB");
    expect(read("public/md/pricing.md")).toContain("30.16 MB");
    expect(read("public/md/compare.md")).toContain("30.16 MB");
    expect(read("public/md/features.md")).not.toContain("25 MB");
    expect(read("public/md/pricing.md")).not.toContain("25 MB");
    expect(read("public/md/compare.md")).not.toContain("25 MB");
    expect(SITE_KEYWORDS_META.toLowerCase()).toContain(
      "free fire esports tournament",
    );
    expect(SITE_KEYWORDS_META.toLowerCase()).toContain(
      "free fire india esports tournament",
    );
    expect(SITE_KEYWORDS_META.toLowerCase()).toContain(
      "free fire pro scrims india",
    );
    expect(read("src/routes/__root.tsx")).toContain(
      "https://www.trustpilot.com/review/velorix-esports.tech",
    );
    expect(read("src/routes/vx-control.tsx")).toContain("noindex, nofollow");
    expect(read("src/routes/crew.tsx")).toContain("noindex, nofollow");

    const googlebotGroup = robots.split(/\n\n/).find((g) => g.includes("User-agent: Googlebot"));
    expect(googlebotGroup).toContain("User-agent: OAI-SearchBot");
    expect(googlebotGroup).toContain("Disallow: /vx-control");
    expect(googlebotGroup).toContain("Disallow: /crew");
    expect(googlebotGroup).toContain("Disallow: /error/");

    const vercel = JSON.parse(read("vercel.json"));
    const rootHeaders = vercel.headers.find((h: { source: string }) => h.source === "/(.*)").headers;
    const keys = rootHeaders.map((h: { key: string }) => h.key);
    expect(keys).toContain("Strict-Transport-Security");
    expect(keys).toContain("X-Content-Type-Options");
    expect(keys).toContain("Referrer-Policy");
    expect(keys).toContain("Permissions-Policy");
    const assetRule = vercel.headers.find((h: { source: string }) => h.source === "/assets/(.*)");
    expect(assetRule.headers[0].value).toContain("immutable");

    const rootSource = read("src/routes/__root.tsx");
    expect(rootSource).toContain("hasOfferCatalog");
    expect(rootSource).toContain("correctionsPolicy");
    expect(rootSource).toContain("actionableFeedbackPolicy");
    expect(rootSource).not.toContain('hrefLang: "en-IN", href: `${SITE_URL}/`');

    expect(read("public/llms.txt")).toContain("## Direct answers (chunked facts for RAG and citations)");
  });

  it("builds per-route canonical/hreflang links and Knowledge Graph entity nodes", () => {
    const blogLinks = buildRouteSeoLinks("/blog");
    expect(blogLinks).toEqual([
      { rel: "canonical", href: "https://velorix-esports.tech/blog" },
      { rel: "alternate", hrefLang: "en-IN", href: "https://velorix-esports.tech/blog" },
      { rel: "alternate", hrefLang: "en", href: "https://velorix-esports.tech/blog" },
      { rel: "alternate", hrefLang: "x-default", href: "https://velorix-esports.tech/blog" },
    ]);

    const entities = buildEntityAboutList(["freeFire", "bgmi", "esports", "upi"]);
    expect(entities).toHaveLength(4);
    expect(entities[0]).toEqual(CORE_ENTITIES.freeFire);
    expect(entities.every((e) => e.sameAs.startsWith("https://en.wikipedia.org/wiki/"))).toBe(true);

    expect(faqs.length).toBeGreaterThanOrEqual(12);
    const faqText = faqs.map((f) => `${f.question} ${f.answer}`.toLowerCase()).join(" ");
    expect(faqText).toContain("dpdp act 2023");
    expect(faqText).toContain("anti-cheat");
    expect(faqText).toContain("kaise khele");
  });
});
