import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const files = [
  "src/data/faqs.ts",
  "src/components/Footer.tsx",
  "src/pages/RefundPolicy.tsx",
  "src/pages/About.tsx",
  "public/llms.txt",
  "public/md/terms.md",
  "public/md/privacy.md",
];

describe("ratings", () => {
  it("shows no hard-coded score while the app has no store listing", () => {
    for (const file of ["HeroSection", "StatsSection", "SocialProofBadges"]) {
      const text = readFileSync(`src/components/${file}.tsx`, "utf8");
      expect(text).not.toMatch(/label: "(App )?Rating"|label: "Google Play"|rating: "\d/);
    }
    expect(readFileSync("src/routes/__root.tsx", "utf8")).not.toContain("aggregateRating");
  });
});

describe("legal claims", () => {
  it.each(files)("%s does not claim that Indian law permits paid skill contests", (file) => {
    const text = readFileSync(file, "utf8").replace(/\s+/g, " ");
    expect(text).not.toMatch(/permitted by Indian law|skill(-based)? contests are permitted|Indian law on games of skill/i);
  });

  it("limits real-reward tournaments to adults in the crawler-readable terms", () => {
    expect(readFileSync("public/md/terms.md", "utf8")).toContain(
      "at least 18 years old to participate in tournaments with real rewards",
    );
  });
});
