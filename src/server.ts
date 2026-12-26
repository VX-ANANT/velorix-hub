import "./lib/error-capture";

import {
  VARY_HEADER,
  appendVaryHeader,
  buildAgentHeaders,
  createMarkdownNotFoundResponse,
  isDocumentPath,
  isOnlyHtml406Body,
  wantsMarkdown,
} from "./lib/agent-http";
import { publicRelease } from "./data/releases";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { MCP_WELL_KNOWN_MANIFEST } from "./lib/mcp/manifest";
import { handleMcpRequest } from "./lib/mcp/streamable-http";

const MARKDOWN_MIRRORS: Record<string, string> = {
  "/": "/md/index.md",
  "/about": "/md/about.md",
  "/contact": "/md/contact.md",
  "/privacy": "/md/privacy.md",
  "/terms": "/md/terms.md",
  "/download": "/md/download.md",
  "/developers": "/md/developers.md",
};

const STATIC_ALIASES: Record<string, { target: string; contentType: string }> =
  {
    "/developers.md": {
      target: "/md/developers.md",
      contentType: "text/markdown; charset=utf-8",
    },
    "/.well-known/llms.txt": {
      target: "/llms.txt",
      contentType: "text/plain; charset=utf-8",
    },
    "/velorix-openapi.json": {
      target: "/openapi.json",
      contentType: "application/json; charset=utf-8",
    },
    "/api/openapi.json": {
      target: "/openapi.json",
      contentType: "application/json; charset=utf-8",
    },
    "/.well-known/openapi.json": {
      target: "/openapi.json",
      contentType: "application/json; charset=utf-8",
    },
    "/.well-known/api-catalog": {
      target: "/api-catalog.json",
      contentType: "application/linkset+json; charset=utf-8",
    },
  };

function mcpAccept(accept: string | null): string {
  const value = accept ?? "";
  const hasJson = /application\/json/i.test(value);
  const hasStream = /text\/event-stream/i.test(value);
  return hasJson && hasStream ? value : "application/json, text/event-stream";
}

function handleMcpManifestRequest(request: Request, url: URL): Response | null {
  if (
    request.method !== "GET" &&
    request.method !== "HEAD" &&
    request.method !== "OPTIONS"
  ) {
    return null;
  }

  const headers = {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, HEAD, POST, DELETE, OPTIONS",
    "access-control-allow-headers":
      "content-type, accept, mcp-session-id, mcp-protocol-version",
    "cache-control": "public, max-age=300, s-maxage=3600",
    vary: VARY_HEADER,
    ...buildAgentHeaders(url.origin, {
      link: `<${url.origin}/mcp>; rel="mcp-server"`,
    }),
  };

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  return new Response(
    request.method === "HEAD"
      ? null
      : JSON.stringify(MCP_WELL_KNOWN_MANIFEST, null, 2),
    { status: 200, headers },
  );
}

function handleStandaloneApiRequest(
  request: Request,
  url: URL,
  path: string,
): Response | null {
  if (
    request.method !== "GET" &&
    request.method !== "HEAD" &&
    request.method !== "OPTIONS"
  ) {
    return null;
  }

  const corsHeaders = {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, HEAD, OPTIONS",
    "cache-control": "public, max-age=60, s-maxage=300",
    ...buildAgentHeaders(url.origin),
  };

  if (
    path === "/api" ||
    path === "/api/v1" ||
    path === "/api/v1/status" ||
    path === "/api/v1/apk/active" ||
    path === "/api/v1/pages"
  ) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    let payload: Record<string, unknown>;
    if (path === "/api" || path === "/api/v1") {
      payload = {
        name: "VeloRix Public API",
        version: "v1",
        mode: "standalone",
        endpoints: {
          status: `${url.origin}/api/v1/status`,
          activeApk: `${url.origin}/api/v1/apk/active`,
          pages: `${url.origin}/api/v1/pages`,
          openapi: `${url.origin}/openapi.json`,
          mcp: `${url.origin}/mcp`,
        },
      };
    } else if (path === "/api/v1/status") {
      payload = {
        ok: true,
        status: "operational",
        mode: "standalone",
        maintenance: false,
        checked_at: new Date().toISOString(),
      };
    } else if (path === "/api/v1/apk/active") {
      payload = {
        version: publicRelease.version,
        file_path: publicRelease.filename,
        file_size: publicRelease.sizeBytes,
        size_label: publicRelease.sizeLabel,
        download_url: `${url.origin}${publicRelease.url}`,
        download_page: `${url.origin}/download`,
        sha256: publicRelease.sha256,
        released_at: publicRelease.date,
        changelog: publicRelease.items.join(" "),
        source: "release-metadata",
      };
    } else {
      payload = { items: [], pages: [], total: 0, mode: "standalone" };
    }

    return new Response(
      request.method === "HEAD" ? null : JSON.stringify(payload),
      {
        status: 200,
        headers: corsHeaders,
      },
    );
  }

  return null;
}

async function handleStaticAlias(
  request: Request,
  url: URL,
  path: string,
): Promise<Response | null> {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const alias = STATIC_ALIASES[path];
  if (!alias) return null;

  const upstream = await fetch(new URL(alias.target, url.origin), {
    headers: { accept: "text/plain, application/json, */*" },
  });
  if (!upstream.ok) return null;

  const body = request.method === "HEAD" ? null : await upstream.text();
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": alias.contentType,
      "access-control-allow-origin": "*",
      vary: VARY_HEADER,
      "cache-control": "public, max-age=300, s-maxage=3600",
      ...buildAgentHeaders(url.origin),
    },
  });
}

async function maybeServeMarkdownMirror(
  request: Request,
  url: URL,
  path: string,
): Promise<Response | null> {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const mirror = MARKDOWN_MIRRORS[path];
  if (!mirror) return null;

  const acceptsHtml = /text\/html|\*\/\*/i.test(
    request.headers.get("accept") ?? "*/*",
  );
  if (!wantsMarkdown(request, url) && acceptsHtml) return null;

  const upstream = await fetch(new URL(mirror, url.origin), {
    headers: { accept: "text/plain" },
  });
  if (!upstream.ok) return null;

  const body = request.method === "HEAD" ? null : await upstream.text();
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: VARY_HEADER,
      "cache-control": "public, max-age=300, s-maxage=600",
      ...buildAgentHeaders(url.origin, {
        link: `<${url.origin}${mirror}>; rel="alternate"; type="text/markdown"`,
      }),
    },
  });
}

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

async function normalizeAgentNotFound(
  request: Request,
  response: Response,
): Promise<Response> {
  const url = new URL(request.url);
  if (!isDocumentPath(url.pathname)) return response;
  if (!wantsMarkdown(request, url)) return response;

  if (response.status === 404) {
    return createMarkdownNotFoundResponse(
      url.origin,
      url.pathname,
      request.method,
    );
  }

  // TanStack Start rejects non-HTML Accept headers (e.g. Accept: text/markdown)
  // on unmatched paths with 406 {"error":"Only HTML requests are supported here"}.
  // Probe with Accept: text/html so known routes keep working and unknown paths
  // return a real HTTP 404 with a Markdown error body.
  if (response.status === 406) {
    const body = await response.clone().text();
    const contentType = response.headers.get("content-type") ?? "";
    const isHtmlOnly406 =
      isOnlyHtml406Body(body) ||
      (request.method === "HEAD" &&
        body === "" &&
        contentType.includes("application/json"));
    if (isHtmlOnly406) {
      const htmlHeaders = new Headers(request.headers);
      htmlHeaders.set("accept", "text/html");
      const probeReq = new Request(request.url, {
        method: request.method,
        headers: htmlHeaders,
      });
      const handler = await getServerEntry();
      const probeRes = await handler.fetch(probeReq, undefined, undefined);
      if (probeRes.status === 404) {
        return createMarkdownNotFoundResponse(
          url.origin,
          url.pathname,
          request.method,
        );
      }
      return probeRes;
    }
  }

  return response;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    const path =
      url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";

    if (path === "/mcp") {
      return handleMcpRequest(request, {
        apiBase: `${url.origin}/api/v1`,
        acceptHeader: mcpAccept(request.headers.get("accept")),
      });
    }

    if (path === "/.well-known/mcp") {
      if (request.method === "POST" || request.method === "DELETE") {
        return handleMcpRequest(request, {
          apiBase: `${url.origin}/api/v1`,
          acceptHeader: mcpAccept(request.headers.get("accept")),
        });
      }
      const manifestRes = handleMcpManifestRequest(request, url);
      if (manifestRes) return manifestRes;
    }

    if (path === "/mcp.json") {
      const manifestRes = handleMcpManifestRequest(request, url);
      if (manifestRes) return manifestRes;
    }

    const standaloneApi = handleStandaloneApiRequest(request, url, path);
    if (standaloneApi) {
      return standaloneApi;
    }

    const aliasRes = await handleStaticAlias(request, url, path);
    if (aliasRes) {
      return aliasRes;
    }

    const markdownMirror = await maybeServeMarkdownMirror(request, url, path);
    if (markdownMirror) {
      return markdownMirror;
    }

    try {
      const handler = await getServerEntry();
      let response = await handler.fetch(request, env, ctx);
      response = await normalizeAgentNotFound(request, response);
      response = await normalizeCatastrophicSsrResponse(response);

      if (isDocumentPath(url.pathname)) {
        const headers = new Headers(response.headers);
        headers.set("vary", appendVaryHeader(headers.get("vary"), VARY_HEADER));
        for (const [k, v] of Object.entries(buildAgentHeaders(url.origin))) {
          if (!headers.has(k)) headers.set(k, v);
        }
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers,
        });
      }
      return response;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
