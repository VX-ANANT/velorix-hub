import { describe, expect, it } from "vitest";
import { allowGlassEffects, supportEmailUrl } from "../src/components/liquid-glass/policy";
const desktop = { touch: false, reducedMotion: false, saveData: false, userAgent: "Mozilla/5.0 Chrome" };
describe("glass performance fallbacks", () => {
  it("keeps touch devices on CSS", () => expect(allowGlassEffects({ ...desktop, touch: true })).toBe(false));
  it("allows an explicitly requested touch page sweep", () => expect(allowGlassEffects({ ...desktop, touch: true, allowTouch: true })).toBe(true));
  it("still blocks touch sweeps when reduced motion is enabled", () => expect(allowGlassEffects({ ...desktop, touch: true, allowTouch: true, reducedMotion: true })).toBe(false));
  it("still blocks touch sweeps when data saver is enabled", () => expect(allowGlassEffects({ ...desktop, touch: true, allowTouch: true, saveData: true })).toBe(false));
  it("still skips crawler touch sweeps", () => expect(allowGlassEffects({ ...desktop, touch: true, allowTouch: true, userAgent: "Google-InspectionTool" })).toBe(false));
  it("honours reduced motion", () => expect(allowGlassEffects({ ...desktop, reducedMotion: true })).toBe(false));
  it("honours data saver", () => expect(allowGlassEffects({ ...desktop, saveData: true })).toBe(false));
  it("skips crawler WebGL", () => expect(allowGlassEffects({ ...desktop, userAgent: "Google-InspectionTool" })).toBe(false));
  it("allows capable desktop visits", () => expect(allowGlassEffects(desktop)).toBe(true));
});
describe("contact email preparation", () => {
  it("addresses the official support inbox and encodes user text as content", () => {
    const url = supportEmailUrl("Bug report", "Anant", "player@example.com", "Help &bcc=attacker@example.com\nUID: 12345678");
    expect(url.startsWith("mailto:service.veloxyra@gmail.com?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect([...params.keys()]).toEqual(["subject", "body"]);
    expect(params.get("subject")).toBe("[VeloRix] Bug report");
    expect(params.get("body")).toContain("Help &bcc=attacker@example.com\nUID: 12345678");
  });
});
