import { describe, expect, it } from "vitest";
import { isSnowSeason } from "../src/lib/seasonalSnow";

describe("isSnowSeason (annual Dec 15 – Jan 30 window)", () => {
  it("is inactive right before December 15", () => {
    expect(isSnowSeason(new Date(2025, 11, 14, 23, 59, 59))).toBe(false);
    expect(isSnowSeason(new Date(2026, 11, 14, 12, 0, 0))).toBe(false);
  });

  it("activates on December 15 and remains active through year end", () => {
    expect(isSnowSeason(new Date(2025, 11, 15, 0, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2025, 11, 25, 12, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2025, 11, 31, 23, 59, 59))).toBe(true);
    expect(isSnowSeason(new Date(2026, 11, 15, 0, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2026, 11, 23, 21, 0, 0))).toBe(true);
  });

  it("stays active from January 1 through January 30 of the next year", () => {
    expect(isSnowSeason(new Date(2026, 0, 1, 0, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2026, 0, 15, 12, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2026, 0, 30, 23, 59, 59))).toBe(true);
    expect(isSnowSeason(new Date(2027, 0, 30, 18, 30, 0))).toBe(true);
  });

  it("turns off on January 31 and stays off through early December", () => {
    expect(isSnowSeason(new Date(2026, 0, 31, 0, 0, 0))).toBe(false);
    expect(isSnowSeason(new Date(2026, 1, 1, 12, 0, 0))).toBe(false);
    expect(isSnowSeason(new Date(2026, 6, 4, 12, 0, 0))).toBe(false);
    expect(isSnowSeason(new Date(2026, 10, 30, 12, 0, 0))).toBe(false);
    expect(isSnowSeason(new Date(2026, 11, 1, 0, 0, 0))).toBe(false);
  });

  it("repeats identically every year including leap years", () => {
    expect(isSnowSeason(new Date(2024, 1, 29, 12, 0, 0))).toBe(false);
    expect(isSnowSeason(new Date(2024, 11, 15, 0, 0, 0))).toBe(true);
    expect(isSnowSeason(new Date(2028, 0, 30, 23, 59, 59))).toBe(true);
    expect(isSnowSeason(new Date(2028, 0, 31, 0, 0, 0))).toBe(false);
  });
});
