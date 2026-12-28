import { describe, expect, it } from "vitest";
import {
  NAV_SCROLL_OFFSET,
  computeSectionScrollTop,
  extractSectionId,
  resolveNavHref,
  resolveScrollBehavior,
} from "../src/lib/navigation";

describe("navigation helpers", () => {
  it("extractSectionId parses hashes and rooted hash links", () => {
    expect(extractSectionId("#features")).toBe("features");
    expect(extractSectionId("/#how-it-works")).toBe("how-it-works");
    expect(extractSectionId("  #faq  ")).toBe("faq");
    expect(extractSectionId("#")).toBeNull();
    expect(extractSectionId("")).toBeNull();
    expect(extractSectionId("/about")).toBeNull();
  });

  it("resolveNavHref keeps hash links on home and roots them on inner pages", () => {
    expect(resolveNavHref("#home", false, "/")).toBe("#home");
    expect(resolveNavHref("#features", false, "/")).toBe("#features");
    expect(resolveNavHref("#home", false, "/about")).toBe("/");
    expect(resolveNavHref("#features", false, "/blog")).toBe("/#features");
    expect(resolveNavHref("#faq", false, "/download")).toBe("/#faq");
    expect(resolveNavHref("/blog", true, "/about")).toBe("/blog");
    expect(resolveNavHref("/about", true, "/")).toBe("/about");
  });

  it("computeSectionScrollTop offsets by navbar height and clamps at zero", () => {
    expect(computeSectionScrollTop(1539, 0)).toBe(1539 - NAV_SCROLL_OFFSET);
    expect(computeSectionScrollTop(400, 1000, 90)).toBe(1310);
    expect(computeSectionScrollTop(20, 0, 88)).toBe(0);
    expect(computeSectionScrollTop(120.6, 10.2, 88)).toBe(43);
  });

  it("resolveScrollBehavior uses instant for reduced motion or long jumps", () => {
    expect(resolveScrollBehavior(500, true)).toBe("instant");
    expect(resolveScrollBehavior(1200, false)).toBe("smooth");
    expect(resolveScrollBehavior(-1800, false)).toBe("smooth");
    expect(resolveScrollBehavior(5000, false)).toBe("instant");
    expect(resolveScrollBehavior(-7200, false)).toBe("instant");
  });
});
