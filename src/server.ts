import "./lib/error-capture";

import {
  buildAgentHeaders,
  createMarkdownNotFoundResponse,
  isDocumentPath,
  isOnlyHtml406Body,
  wantsMarkdown,
} from "./lib/agent-http";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { handleMcpRequest } from "./lib/mcp/streamable-http";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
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
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

async function normalizeAgentNotFound(request: Request, response: Response): Promise<Response> {
  const url = new URL(request.url);
  if (!isDocumentPath(url.pathname)) return response;
  if (!wantsMarkdown(request, url)) return response;

  if (response.status === 404) {
    return createMarkdownNotFoundResponse(url.origin, url.pathname);
  }

  // TanStack Start rejects non-HTML Accept headers (e.g. Accept: text/markdown)
  // on unmatched paths with 406 {"error":"Only HTML requests are supported here"}.
  // Probe with Accept: text/html so known routes keep working and unknown paths
  // return a real HTTP 404 with a Markdown error body.
  if (response.status === 406) {
    const body = await response.clone().text();
    if (isOnlyHtml406Body(body)) {
      const htmlHeaders = new Headers(request.headers);
      htmlHeaders.set("accept", "text/html");
      const probeReq = new Request(request.url, {
        method: request.method,
        headers: htmlHeaders,
      });
      const handler = await getServerEntry();
      const probeRes = await handler.fetch(probeReq, undefined, undefined);
      if (probeRes.status === 404) {
        return createMarkdownNotFoundResponse(url.origin, url.pathname);
      }
      return probeRes;
    }
  }

  return response;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";

    if (
      path === "/mcp" ||
      (path === "/.well-known/mcp" &&
        (request.method === "POST" ||
          request.method === "DELETE" ||
          request.method === "OPTIONS"))
    ) {
      return handleMcpRequest(request);
    }

    try {
      const handler = await getServerEntry();
      let response = await handler.fetch(request, env, ctx);
      response = await normalizeAgentNotFound(request, response);
      response = await normalizeCatastrophicSsrResponse(response);

      if (isDocumentPath(url.pathname) && response.headers.get("vary") == null) {
        const headers = new Headers(response.headers);
        for (const [k, v] of Object.entries(buildAgentHeaders(url.origin, { vary: "Accept, Accept-Encoding" }))) {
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
