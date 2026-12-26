/**
 * Shared agent-readiness HTTP helpers (Web Standard Fetch API only — safe in
 * Vercel Edge Middleware, Node SSR, and Vitest).
 */

export const VARY_HEADER = "Accept, Accept-Encoding";

export const AGENT_STATIC_HEADERS: Record<string, string> = {
  "ratelimit-policy": '"static";q=600;w=60, "default";q=120;w=60',
  ratelimit: '"static";r=600;t=60',
  "x-ratelimit-limit": "600",
  "x-ratelimit-remaining": "600",
  "x-ratelimit-reset": "60",
  "x-api-version": "v1",
  "access-control-expose-headers":
    "RateLimit, RateLimit-Policy, Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, X-API-Version, Link, Mcp-Session-Id, Mcp-Protocol-Version",
};

export const MARKDOWN_404_BODY = `# 404 Not Found

The requested path does not exist on VeloRix Tournaments.

## Where to look instead

- Site index for agents: [/llms.txt](/llms.txt)
- Full text export: [/llms-full.txt](/llms-full.txt)
- Developer resources: [/developers](/developers)
- OpenAPI specification: [/openapi.json](/openapi.json)
- JSON API index: [/api/v1](/api/v1)
- MCP server handshake: [/.well-known/mcp](/.well-known/mcp)
- Sitemap: [/sitemap.xml](/sitemap.xml)
- Home: [/](/)

Contact: service.veloxyra@gmail.com
`;

export function buildAgentHeaders(
  origin: string,
  extra: Record<string, string> = {},
): Record<string, string> {
  return {
    ...AGENT_STATIC_HEADERS,
    link: [
      `<${origin}/md/versioning.md>; rel="deprecation-policy"`,
      `<${origin}/openapi.json>; rel="service-desc"`,
      `<${origin}/.well-known/api-catalog>; rel="api-catalog"`,
      `<${origin}/llms.txt>; rel="help"`,
      ...(extra.link ? [extra.link] : []),
    ].join(", "),
    ...Object.fromEntries(
      Object.entries(extra).filter(([key]) => key !== "link"),
    ),
  };
}

function qualityForType(accept: string, mediaType: string): number {
  const target = mediaType.toLowerCase();
  const match = accept
    .split(",")
    .map((part) => part.trim())
    .find((part) => part.toLowerCase().startsWith(target));
  if (!match) return 0;
  const qv = /;\s*q=([0-9.]+)/i.exec(match);
  if (!qv) return 1;
  const parsed = Number.parseFloat(qv[1]);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Appends missing Vary tokens without overwriting existing tokens like `Origin`.
 */
export function appendVaryHeader(
  existing: string | null,
  required: string,
): string {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const source of [existing ?? "", required]) {
    for (const raw of source.split(",")) {
      const token = raw.trim();
      if (!token) continue;
      const key = token.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      ordered.push(token);
    }
  }
  return ordered.join(", ");
}

/**
 * Returns true when the client explicitly prefers Markdown via `Accept: text/markdown`
 * (with positive quality >= `text/html`) or `?format=md`.
 */
export function wantsMarkdown(request: Request, url?: URL): boolean {
  const parsedUrl = url ?? new URL(request.url);
  if (parsedUrl.searchParams.get("format") === "md") return true;
  const accept = request.headers.get("accept") ?? "";
  if (!/text\/markdown/i.test(accept)) return false;
  const mdQuality = qualityForType(accept, "text/markdown");
  if (mdQuality <= 0) return false;
  return mdQuality >= qualityForType(accept, "text/html");
}

/**
 * Creates a real HTTP 404 response with a Markdown body and recovery links.
 */
export function createMarkdownNotFoundResponse(
  origin: string,
  pathname?: string,
  method: string = "GET",
): Response {
  const body =
    pathname && pathname !== "/"
      ? MARKDOWN_404_BODY.replace(
          "The requested path does not exist on VeloRix Tournaments.",
          `The requested path \`${sanitizePathForMarkdown(pathname)}\` does not exist on VeloRix Tournaments.`,
        )
      : MARKDOWN_404_BODY;

  return new Response(method.toUpperCase() === "HEAD" ? null : body, {
    status: 404,
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: VARY_HEADER,
      "cache-control": "no-store",
      ...buildAgentHeaders(origin, {
        link: `<${origin}/404.md>; rel="alternate"; type="text/markdown"`,
      }),
    },
  });
}

function sanitizePathForMarkdown(pathname: string): string {
  return pathname.replace(/[`\r\n<>]/g, "").slice(0, 160);
}

/**
 * Detects TanStack Start's non-HTML rejection payload (`406 {"error":"Only HTML requests are supported here"}`).
 */
export function isOnlyHtml406Body(body: string): boolean {
  try {
    const parsed = JSON.parse(body) as { error?: unknown };
    return (
      typeof parsed.error === "string" &&
      /only html requests are supported/i.test(parsed.error)
    );
  } catch {
    return false;
  }
}

export function isDocumentPath(pathname: string): boolean {
  if (pathname.startsWith("/api/") || pathname === "/api") return false;
  if (pathname.startsWith("/mcp/") || pathname === "/mcp") return false;
  if (pathname.startsWith("/__l5e/")) return false;
  if (pathname.startsWith("/assets/")) return false;
  return true;
}
