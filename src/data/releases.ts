const APK_SIZE_BYTES = 30_161_083;
const APK_URL = "/__l5e/assets-v1/a671a170-c10f-4dc7-a995-75c22b261c12/velorix-release.apk";

/** Active public APK release metadata synced with src/assets/releases/velorix-release.apk.asset.json (kept import-free for Vercel Edge Middleware). */
export const publicRelease = {
  version: "V1-0.0-Dev build",
  date: "October 30, 2026",
  title: "First public release",
  visibility: "Public",
  tag: "release",
  sizeBytes: APK_SIZE_BYTES,
  sizeLabel: `${(APK_SIZE_BYTES / 1_000_000).toFixed(2)} MB`,
  url: APK_URL,
  filename: "velorix-release.apk",
  sha256: "35dc0a88d5f9828d367dd57f44551af6cbcef2ace321e6e3f3952bec7c37f4b9",
  items: ["First publicly available Android development build after private beta testing.", "Free APK download from the official VeloRix website."],
};