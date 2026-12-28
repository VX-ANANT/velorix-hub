export const NAV_SCROLL_OFFSET = 88;

export function extractSectionId(hashOrHref: string): string | null {
  const trimmed = (hashOrHref ?? "").trim();
  if (!trimmed) return null;
  const hashIndex = trimmed.indexOf("#");
  if (hashIndex === -1) return null;
  const id = trimmed.slice(hashIndex + 1).trim();
  return id.length > 0 ? id : null;
}

export function resolveNavHref(
  href: string,
  isRoute: boolean,
  currentPathname: string,
): string {
  if (isRoute) return href;
  if (!href.startsWith("#")) return href;
  const normalizedPath = currentPathname || "/";
  if (normalizedPath === "/") return href;
  return href === "#home" ? "/" : `/${href}`;
}

export function computeSectionScrollTop(
  elementTop: number,
  currentScrollY: number,
  navOffset: number = NAV_SCROLL_OFFSET,
): number {
  return Math.max(0, Math.round(elementTop + currentScrollY - navOffset));
}

export function resolveScrollBehavior(
  distancePx: number,
  prefersReducedMotion: boolean,
): ScrollBehavior {
  if (prefersReducedMotion) return "instant";
  // CSS `scroll-behavior: smooth` treats `behavior: "auto"` as smooth; use
  // `"instant"` for long jumps so mobile navigation lands reliably on target.
  return Math.abs(distancePx) > 2400 ? "instant" : "smooth";
}
