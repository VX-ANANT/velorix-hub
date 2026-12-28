import { describe, expect, it } from "vitest";
import { sectionScrollTop } from "../src/lib/section-scroll";

describe("navigation section scrolling", () => {
  it("keeps a section below the fixed mobile header", () => {
    expect(sectionScrollTop(1500, 0, 96)).toBe(1388);
  });
  it("uses document position when switching sections after scrolling", () => {
    expect(sectionScrollTop(400, 1000, 96)).toBe(1288);
  });
  it("returns Home to the start instead of a negative position", () => {
    expect(sectionScrollTop(-1500, 1500, 96)).toBe(0);
  });
});