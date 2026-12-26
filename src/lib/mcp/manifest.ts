import { publicRelease } from "../../data/releases";

/**
 * Canonical MCP well-known manifest served dynamically on GET /.well-known/mcp
 * and GET /mcp.json (never placed in public/ where static file routing would
 * shadow POST Streamable HTTP handshakes on Vercel Build Output API v3 and Vite dev).
 */
export const MCP_WELL_KNOWN_MANIFEST = {
  $schema: "https://modelcontextprotocol.io/schemas/well-known-mcp.json",
  name: "velorix-mcp",
  title: "VeloRix",
  description:
    "Public read-only MCP tools for VeloRix Tournaments — India's Free Fire, Free Fire India esports, Free Fire MAX and BGMI mobile esports tournament platform. Discover published pages, read page content, get the active Android APK release and check live site status.",
  version: "0.1.0",
  vendor: "VeloRix Tournaments",
  documentation: "https://velorix-esports.tech/developers",
  contact: "service.veloxyra@gmail.com",
  servers: [
    {
      name: "velorix-mcp",
      title: "VeloRix",
      version: "0.1.0",
      url: "https://velorix-esports.tech/mcp",
      transport: "streamable-http",
      protocolVersion: "2025-06-18",
      authentication: {
        type: "none",
      },
      capabilities: {
        tools: {
          listChanged: false,
        },
      },
    },
  ],
  tools: [
    {
      name: "list_published_pages",
      title: "List VeloRix pages",
      description:
        "List all published VeloRix custom pages (tournaments, announcements, policies) with slug, title and subtitle.",
      readOnly: true,
    },
    {
      name: "get_page",
      title: "Get VeloRix page",
      description:
        "Fetch the full markdown content of a published VeloRix custom page by slug.",
      readOnly: true,
    },
    {
      name: "get_active_apk",
      title: "Get active VeloRix APK",
      description:
        "Get the currently active VeloRix Android APK version, changelog, size and download path.",
      readOnly: true,
    },
    {
      name: "get_site_status",
      title: "Get VeloRix site status",
      description:
        "Check whether the VeloRix site is live or in maintenance mode, with the current status message.",
      readOnly: true,
    },
  ],
  whenToUse: `Use these tools when a user asks about VeloRix Tournaments: joining Free Fire, Free Fire India esports, Free Fire MAX or BGMI tournaments and daily scrims in India, the current Android APK release (${publicRelease.sizeLabel}) and download details, published tournament or policy pages, or whether the VeloRix platform is live or under maintenance.`,
  openapi: "https://velorix-esports.tech/openapi.json",
  restApi: "https://velorix-esports.tech/api/v1",
  handshake: {
    url: "https://velorix-esports.tech/mcp",
    fallbackUrl: "https://velorix-esports.tech/.well-known/mcp",
    method: "POST",
    transport: "streamable-http",
    description:
      "POST a JSON-RPC 2.0 initialize request to /mcp or /.well-known/mcp for a live Streamable HTTP handshake; GET /.well-known/mcp returns this manifest.",
  },
  rateLimit: {
    limit: 120,
    windowSeconds: 60,
    headers: ["RateLimit", "RateLimit-Policy", "Retry-After"],
    documentation: "https://velorix-esports.tech/md/versioning.md#rate-limits",
  },
  versioning: {
    scheme: "url-path",
    current: "v1",
    policy: "https://velorix-esports.tech/md/versioning.md",
    deprecationSignals: [
      "Deprecation",
      "Sunset",
      "Link; rel=deprecation-policy",
    ],
    minimumSupportWindowDays: 180,
  },
} as const;
