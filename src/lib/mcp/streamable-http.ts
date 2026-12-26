/**
 * Public, read-only Streamable HTTP MCP server for VeloRix Tournaments.
 * Pure Web Standard implementation (no Node-only APIs) so it runs identically
 * in Vercel Edge Middleware, TanStack Start Node SSR, and Vitest.
 *
 * Implements MCP Streamable HTTP transport (protocol 2025-06-18, plus
 * backward negotiation for 2025-03-26 and 2024-11-05) with zero auth,
 * matching public/.well-known/mcp.
 */

import { buildAgentHeaders } from "../agent-http";
import { publicRelease } from "../../data/releases";

export const MCP_SERVER_INFO = {
  name: "velorix-mcp",
  title: "VeloRix",
  version: "0.1.0",
} as const;

export const MCP_INSTRUCTIONS =
  "Public read-only tools for VeloRix Tournaments — India's Free Fire, Free Fire India esports, Free Fire MAX and BGMI mobile esports tournament platform. No authentication is required. Use `list_published_pages` to discover tournaments, announcements and policy pages, `get_page` to read one by slug, `get_active_apk` to get the current Android APK release details, and `get_site_status` to check whether the site is live.";

export const SUPPORTED_PROTOCOL_VERSIONS = [
  "2025-06-18",
  "2025-03-26",
  "2024-11-05",
] as const;

const DEFAULT_API_BASE = "https://velorix-esports.tech/api/v1";
const MAX_BODY_BYTES = 64 * 1024;
const SLUG_RE = /^[a-z0-9-]{1,120}$/;

/** Static fallback synced with src/data/releases.ts when upstream DB has no active row. */
const FALLBACK_PUBLIC_RELEASE = {
  version: publicRelease.version,
  file_path: publicRelease.filename,
  file_size: publicRelease.sizeBytes,
  size_label: publicRelease.sizeLabel,
  download_page: "https://velorix-esports.tech/download",
  changelog: publicRelease.items.join(" "),
  released_at: publicRelease.date,
  sha256: publicRelease.sha256,
  source: "release-metadata",
};

export interface McpToolSpec {
  name: string;
  title: string;
  description: string;
  annotations: {
    readOnlyHint: boolean;
    idempotentHint: boolean;
    openWorldHint: boolean;
  };
  inputSchema: Record<string, unknown>;
}

export const MCP_TOOLS: readonly McpToolSpec[] = [
  {
    name: "list_published_pages",
    title: "List VeloRix pages",
    description:
      "List all published VeloRix custom pages (tournaments, announcements, policies) with slug, title and subtitle.",
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_page",
    title: "Get VeloRix page",
    description:
      "Fetch the full markdown content of a published VeloRix custom page by slug.",
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: {
        slug: {
          type: "string",
          minLength: 1,
          maxLength: 120,
          pattern: "^[a-z0-9-]+$",
          description: "Page slug, e.g. 'diwali-cup' or 'refund-policy'.",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
  },
  {
    name: "get_active_apk",
    title: "Get active VeloRix APK",
    description:
      "Get the currently active VeloRix Android APK version, changelog, size and download path.",
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_site_status",
    title: "Get VeloRix site status",
    description:
      "Check whether the VeloRix site is live or in maintenance mode, with the current status message.",
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      $schema: "http://json-schema.org/draft-07/schema#",
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
];

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export interface HandleMcpOptions {
  apiBase?: string;
  fetchImpl?: typeof fetch;
  /** Optional explicit Accept header override (kept compatible with existing middleware). */
  acceptHeader?: string;
}

function negotiateProtocolVersion(requested: unknown): string {
  if (typeof requested === "string") {
    if (
      (SUPPORTED_PROTOCOL_VERSIONS as readonly string[]).includes(requested)
    ) {
      return requested;
    }
  }
  return SUPPORTED_PROTOCOL_VERSIONS[0];
}

function corsHeaders(
  origin: string,
  sessionId?: string,
): Record<string, string> {
  return {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
    "access-control-allow-headers":
      "content-type, accept, mcp-session-id, mcp-protocol-version",
    ...(sessionId ? { "mcp-session-id": sessionId } : {}),
    ...buildAgentHeaders(origin, {
      link: `<${origin}/mcp>; rel="mcp-server"`,
    }),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidRequest(value: unknown): value is JsonRpcRequest {
  return (
    isObject(value) &&
    value.jsonrpc === "2.0" &&
    typeof value.method === "string" &&
    value.method.length > 0 &&
    (value.params === undefined || isObject(value.params))
  );
}

async function fetchJson(
  fetchImpl: typeof fetch,
  url: string,
): Promise<{ ok: boolean; status: number; data: unknown }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetchImpl(url, {
      method: "GET",
      headers: { accept: "application/json" },
      signal: controller.signal,
    });
    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timeout);
  }
}

async function callTool(
  name: string,
  args: Record<string, unknown>,
  apiBase: string,
  fetchImpl: typeof fetch,
) {
  try {
    if (name === "list_published_pages") {
      const res = await fetchJson(fetchImpl, `${apiBase}/pages`);
      if (!res.ok) {
        return {
          content: [
            {
              type: "text",
              text: `Error fetching pages (HTTP ${res.status}).`,
            },
          ],
          isError: true,
        };
      }
      const items = isObject(res.data)
        ? Array.isArray(res.data.items)
          ? res.data.items
          : Array.isArray(res.data.pages)
            ? res.data.pages
            : []
        : [];
      return {
        content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
        structuredContent: { pages: items },
      };
    }

    if (name === "get_page") {
      const rawSlug =
        typeof args.slug === "string" ? args.slug.trim().toLowerCase() : "";
      if (!SLUG_RE.test(rawSlug)) {
        return {
          content: [
            {
              type: "text",
              text: "Invalid slug. Use lowercase letters, digits, and hyphens only (1-120 chars).",
            },
          ],
          isError: true,
        };
      }
      const res = await fetchJson(
        fetchImpl,
        `${apiBase}/pages/${encodeURIComponent(rawSlug)}`,
      );
      if (res.status === 404) {
        return {
          content: [
            {
              type: "text",
              text: `No published page found for slug '${rawSlug}'.`,
            },
          ],
          isError: true,
        };
      }
      if (!res.ok || !isObject(res.data)) {
        return {
          content: [
            {
              type: "text",
              text: `Error fetching page '${rawSlug}' (HTTP ${res.status}).`,
            },
          ],
          isError: true,
        };
      }
      const title =
        typeof res.data.title === "string" ? res.data.title : rawSlug;
      const subtitle =
        typeof res.data.subtitle === "string" ? res.data.subtitle : "";
      const content =
        typeof res.data.content === "string" ? res.data.content : "";
      return {
        content: [
          {
            type: "text",
            text: `# ${title}\n\n${subtitle}\n\n${content}`.trim(),
          },
        ],
        structuredContent: { page: res.data },
      };
    }

    if (name === "get_active_apk") {
      const res = await fetchJson(fetchImpl, `${apiBase}/apk/active`);
      if (res.ok && isObject(res.data)) {
        return {
          content: [{ type: "text", text: JSON.stringify(res.data, null, 2) }],
          structuredContent: { apk: res.data },
        };
      }
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(FALLBACK_PUBLIC_RELEASE, null, 2),
          },
        ],
        structuredContent: { apk: FALLBACK_PUBLIC_RELEASE },
      };
    }

    if (name === "get_site_status") {
      const res = await fetchJson(fetchImpl, `${apiBase}/status`);
      if (!res.ok || !isObject(res.data)) {
        return {
          content: [
            {
              type: "text",
              text: `Error checking site status (HTTP ${res.status}).`,
            },
          ],
          isError: true,
        };
      }
      const status =
        typeof res.data.status === "string" ? res.data.status : "live";
      const message =
        typeof res.data.message === "string"
          ? res.data.message
          : "VeloRix is live.";
      const maintenance = Boolean(res.data.maintenance);
      return {
        content: [{ type: "text", text: `Status: ${status}\n${message}` }],
        structuredContent: { status, maintenance, message },
      };
    }

    return null;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Upstream API request failed.";
    return {
      content: [{ type: "text", text: `Error: ${message}` }],
      isError: true,
    };
  }
}

function makeSessionId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `vlx-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

async function processMessage(
  msg: JsonRpcRequest,
  apiBase: string,
  fetchImpl: typeof fetch,
): Promise<{ response: JsonRpcResponse | null; sessionId?: string }> {
  const isNotification = msg.id === undefined || msg.id === null;
  const id = msg.id ?? null;

  if (msg.method === "initialize") {
    const params = msg.params ?? {};
    const protocolVersion = negotiateProtocolVersion(params.protocolVersion);
    const sessionId = makeSessionId();
    return {
      sessionId,
      response: isNotification
        ? null
        : {
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion,
              capabilities: {
                tools: {
                  listChanged: false,
                },
              },
              serverInfo: MCP_SERVER_INFO,
              instructions: MCP_INSTRUCTIONS,
            },
          },
    };
  }

  if (
    msg.method === "notifications/initialized" ||
    msg.method === "notifications/cancelled" ||
    msg.method.startsWith("notifications/")
  ) {
    return { response: null };
  }

  if (msg.method === "ping") {
    return {
      response: isNotification ? null : { jsonrpc: "2.0", id, result: {} },
    };
  }

  if (msg.method === "tools/list") {
    return {
      response: isNotification
        ? null
        : {
            jsonrpc: "2.0",
            id,
            result: { tools: MCP_TOOLS },
          },
    };
  }

  if (msg.method === "tools/call") {
    const params = msg.params ?? {};
    const name = typeof params.name === "string" ? params.name : "";
    const args = isObject(params.arguments) ? params.arguments : {};
    if (!name) {
      return {
        response: isNotification
          ? null
          : {
              jsonrpc: "2.0",
              id,
              error: {
                code: -32602,
                message: "Missing required parameter 'name'.",
              },
            },
      };
    }
    const result = await callTool(name, args, apiBase, fetchImpl);
    if (!result) {
      return {
        response: isNotification
          ? null
          : {
              jsonrpc: "2.0",
              id,
              error: { code: -32602, message: `Unknown tool '${name}'.` },
            },
      };
    }
    return {
      response: isNotification ? null : { jsonrpc: "2.0", id, result },
    };
  }

  if (msg.method === "resources/list") {
    return {
      response: isNotification
        ? null
        : { jsonrpc: "2.0", id, result: { resources: [] } },
    };
  }

  if (msg.method === "prompts/list") {
    return {
      response: isNotification
        ? null
        : { jsonrpc: "2.0", id, result: { prompts: [] } },
    };
  }

  return {
    response: isNotification
      ? null
      : {
          jsonrpc: "2.0",
          id,
          error: {
            code: -32601,
            message: `Method not found: ${msg.method}`,
          },
        },
  };
}

/**
 * Handles Streamable HTTP MCP requests (`POST`, `DELETE`, `OPTIONS`, and `GET`
 * on `/mcp` returning 405 per MCP Streamable HTTP 2025-06-18).
 */
export async function handleMcpRequest(
  request: Request,
  options: HandleMcpOptions = {},
): Promise<Response> {
  const url = new URL(request.url);
  const apiBase = options.apiBase ?? DEFAULT_API_BASE;
  const fetchImpl = options.fetchImpl ?? fetch;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(url.origin),
    });
  }

  if (request.method === "DELETE") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(url.origin),
    });
  }

  if (request.method === "GET") {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32000,
          message:
            "Method Not Allowed. POST JSON-RPC 2.0 requests to this Streamable HTTP MCP endpoint; GET /.well-known/mcp returns the manifest.",
        },
      }),
      {
        status: 405,
        headers: {
          "content-type": "application/json; charset=utf-8",
          allow: "POST, DELETE, OPTIONS",
          ...corsHeaders(url.origin),
        },
      },
    );
  }

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32000,
          message: `Unsupported HTTP method: ${request.method}`,
        },
      }),
      {
        status: 405,
        headers: {
          "content-type": "application/json; charset=utf-8",
          allow: "POST, DELETE, OPTIONS",
          ...corsHeaders(url.origin),
        },
      },
    );
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Request body too large (max 64 KB)." },
      }),
      {
        status: 413,
        headers: {
          "content-type": "application/json; charset=utf-8",
          ...corsHeaders(url.origin),
        },
      },
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON." },
      }),
      {
        status: 400,
        headers: {
          "content-type": "application/json; charset=utf-8",
          ...corsHeaders(url.origin),
        },
      },
    );
  }

  const inboundSession = request.headers.get("mcp-session-id") ?? undefined;
  const accept =
    options.acceptHeader ?? request.headers.get("accept") ?? "application/json";
  const wantsSse =
    /text\/event-stream/i.test(accept) && !/application\/json/i.test(accept);

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32600, message: "Invalid Request: empty batch." },
        }),
        {
          status: 400,
          headers: {
            "content-type": "application/json; charset=utf-8",
            ...corsHeaders(url.origin, inboundSession),
          },
        },
      );
    }
    const responses: JsonRpcResponse[] = [];
    let sessionId = inboundSession;
    for (const item of parsed) {
      if (!isValidRequest(item)) {
        responses.push({
          jsonrpc: "2.0",
          id:
            isObject(item) &&
            (typeof item.id === "string" || typeof item.id === "number")
              ? item.id
              : null,
          error: { code: -32600, message: "Invalid Request." },
        });
        continue;
      }
      const outcome = await processMessage(item, apiBase, fetchImpl);
      if (outcome.sessionId) sessionId = outcome.sessionId;
      if (outcome.response) responses.push(outcome.response);
    }
    if (responses.length === 0) {
      return new Response(null, {
        status: 202,
        headers: corsHeaders(url.origin, sessionId),
      });
    }
    return formatMcpResponse(responses, url.origin, sessionId, wantsSse);
  }

  if (!isValidRequest(parsed)) {
    return new Response(
      JSON.stringify({
        jsonrpc: "2.0",
        id:
          isObject(parsed) &&
          (typeof parsed.id === "string" || typeof parsed.id === "number")
            ? parsed.id
            : null,
        error: { code: -32600, message: "Invalid Request." },
      }),
      {
        status: 400,
        headers: {
          "content-type": "application/json; charset=utf-8",
          ...corsHeaders(url.origin, inboundSession),
        },
      },
    );
  }

  const outcome = await processMessage(parsed, apiBase, fetchImpl);
  const sessionId = outcome.sessionId ?? inboundSession;
  if (!outcome.response) {
    return new Response(null, {
      status: 202,
      headers: corsHeaders(url.origin, sessionId),
    });
  }

  return formatMcpResponse(outcome.response, url.origin, sessionId, wantsSse);
}

function formatMcpResponse(
  payload: JsonRpcResponse | JsonRpcResponse[],
  origin: string,
  sessionId: string | undefined,
  wantsSse: boolean,
): Response {
  const json = JSON.stringify(payload);
  const headers = {
    ...corsHeaders(origin, sessionId),
    "cache-control": "no-store",
    "mcp-protocol-version": SUPPORTED_PROTOCOL_VERSIONS[0],
  };

  if (wantsSse) {
    return new Response(`event: message\ndata: ${json}\n\n`, {
      status: 200,
      headers: {
        ...headers,
        "content-type": "text/event-stream; charset=utf-8",
      },
    });
  }

  return new Response(json, {
    status: 200,
    headers: {
      ...headers,
      "content-type": "application/json; charset=utf-8",
    },
  });
}
