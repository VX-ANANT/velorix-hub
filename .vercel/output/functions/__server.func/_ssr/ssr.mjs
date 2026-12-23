//#region node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
/**
* Shared agent-readiness HTTP helpers (Web Standard Fetch API only — safe in
* Vercel Edge Middleware, Node SSR, and Vitest).
*/
var VARY_HEADER = "Accept, Accept-Encoding";
var AGENT_STATIC_HEADERS = {
	"ratelimit-policy": "\"static\";q=600;w=60, \"default\";q=120;w=60",
	ratelimit: "\"static\";r=600;t=60",
	"x-ratelimit-limit": "600",
	"x-ratelimit-remaining": "600",
	"x-ratelimit-reset": "60",
	"x-api-version": "v1",
	"access-control-expose-headers": "RateLimit, RateLimit-Policy, Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, X-API-Version, Link, Mcp-Session-Id, Mcp-Protocol-Version"
};
var MARKDOWN_404_BODY = `# 404 Not Found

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
function buildAgentHeaders(origin, extra = {}) {
	return {
		...AGENT_STATIC_HEADERS,
		link: [
			`<${origin}/md/versioning.md>; rel="deprecation-policy"`,
			`<${origin}/openapi.json>; rel="service-desc"`,
			`<${origin}/.well-known/api-catalog>; rel="api-catalog"`,
			`<${origin}/llms.txt>; rel="help"`,
			...extra.link ? [extra.link] : []
		].join(", "),
		...Object.fromEntries(Object.entries(extra).filter(([key]) => key !== "link"))
	};
}
function qualityForType(accept, mediaType) {
	const target = mediaType.toLowerCase();
	const match = accept.split(",").map((part) => part.trim()).find((part) => part.toLowerCase().startsWith(target));
	if (!match) return 0;
	const qv = /;\s*q=([0-9.]+)/i.exec(match);
	if (!qv) return 1;
	const parsed = Number.parseFloat(qv[1]);
	return Number.isFinite(parsed) ? parsed : 0;
}
/**
* Returns true when the client explicitly prefers Markdown via `Accept: text/markdown`
* (with quality >= `text/html`) or `?format=md`.
*/
function wantsMarkdown(request, url) {
	if ((url ?? new URL(request.url)).searchParams.get("format") === "md") return true;
	const accept = request.headers.get("accept") ?? "";
	if (!/text\/markdown/i.test(accept)) return false;
	return qualityForType(accept, "text/markdown") >= qualityForType(accept, "text/html");
}
/**
* Creates a real HTTP 404 response with a Markdown body and recovery links.
*/
function createMarkdownNotFoundResponse(origin, pathname) {
	const body = pathname && pathname !== "/" ? MARKDOWN_404_BODY.replace("The requested path does not exist on VeloRix Tournaments.", `The requested path \`${sanitizePathForMarkdown(pathname)}\` does not exist on VeloRix Tournaments.`) : MARKDOWN_404_BODY;
	return new Response(body, {
		status: 404,
		headers: {
			"content-type": "text/markdown; charset=utf-8",
			vary: VARY_HEADER,
			"cache-control": "no-store",
			...buildAgentHeaders(origin, { link: `<${origin}/404.md>; rel="alternate"; type="text/markdown"` })
		}
	});
}
function sanitizePathForMarkdown(pathname) {
	return pathname.replace(/[`\r\n<>]/g, "").slice(0, 160);
}
/**
* Detects TanStack Start's non-HTML rejection payload (`406 {"error":"Only HTML requests are supported here"}`).
*/
function isOnlyHtml406Body(body) {
	try {
		const parsed = JSON.parse(body);
		return typeof parsed.error === "string" && /only html requests are supported/i.test(parsed.error);
	} catch {
		return false;
	}
}
function isDocumentPath(pathname) {
	if (pathname.startsWith("/api/") || pathname === "/api") return false;
	if (pathname.startsWith("/mcp/") || pathname === "/mcp") return false;
	if (pathname.startsWith("/__l5e/")) return false;
	if (pathname.startsWith("/assets/")) return false;
	return true;
}
var velorix_release_apk_asset_default = {
	version: 1,
	asset_id: "a671a170-c10f-4dc7-a995-75c22b261c12",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/a671a170-c10f-4dc7-a995-75c22b261c12/velorix-release.apk",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/a671a170-c10f-4dc7-a995-75c22b261c12/velorix-release.apk",
	original_filename: "velorix-release.apk",
	size: 30161083,
	content_type: "application/vnd.android.package-archive",
	created_at: "2026-10-30T04:35:43Z"
};
var publicRelease = {
	version: "V1-0.0-Dev build",
	date: "October 30, 2026",
	title: "First public release",
	visibility: "Public",
	tag: "release",
	sizeBytes: velorix_release_apk_asset_default.size,
	sizeLabel: `${(velorix_release_apk_asset_default.size / 1e6).toFixed(2)} MB`,
	url: velorix_release_apk_asset_default.url,
	filename: "velorix-release.apk",
	sha256: "35dc0a88d5f9828d367dd57f44551af6cbcef2ace321e6e3f3952bec7c37f4b9",
	items: ["First publicly available Android development build after private beta testing.", "Free APK download from the official VeloRix website."]
};
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
/**
* Public, read-only Streamable HTTP MCP server for VeloRix Tournaments.
* Pure Web Standard implementation (no Node-only APIs) so it runs identically
* in Vercel Edge Middleware, TanStack Start Node SSR, and Vitest.
*
* Implements MCP Streamable HTTP transport (protocol 2025-06-18, plus
* backward negotiation for 2025-03-26 and 2024-11-05) with zero auth,
* matching public/.well-known/mcp.
*/
var MCP_SERVER_INFO = {
	name: "velorix-mcp",
	title: "VeloRix",
	version: "0.1.0"
};
var MCP_INSTRUCTIONS = "Public read-only tools for VeloRix Tournaments — India's Free Fire, Free Fire India esports, Free Fire MAX and BGMI mobile esports tournament platform. No authentication is required. Use `list_published_pages` to discover tournaments, announcements and policy pages, `get_page` to read one by slug, `get_active_apk` to get the current Android APK release details, and `get_site_status` to check whether the site is live.";
var SUPPORTED_PROTOCOL_VERSIONS = [
	"2025-06-18",
	"2025-03-26",
	"2024-11-05"
];
var DEFAULT_API_BASE = "https://velorix-esports.tech/api/v1";
var MAX_BODY_BYTES = 65536;
var SLUG_RE = /^[a-z0-9-]{1,120}$/;
/** Static fallback aligned with src/data/releases.ts when upstream DB has no active row. */
var FALLBACK_PUBLIC_RELEASE = {
	version: "V1-0.0-Dev build",
	file_path: "velorix-release.apk",
	file_size: 30161083,
	size_label: "30.16 MB",
	download_page: "https://velorix-esports.tech/download",
	changelog: "First publicly available Android development build after private beta testing. Free APK download from the official VeloRix website.",
	released_at: "2026-10-30",
	sha256: "35dc0a88d5f9828d367dd57f44551af6cbcef2ace321e6e3f3952bec7c37f4b9",
	source: "release-metadata"
};
var MCP_TOOLS = [
	{
		name: "list_published_pages",
		title: "List VeloRix pages",
		description: "List all published VeloRix custom pages (tournaments, announcements, policies) with slug, title and subtitle.",
		annotations: {
			readOnlyHint: true,
			idempotentHint: true,
			openWorldHint: false
		},
		inputSchema: {
			$schema: "http://json-schema.org/draft-07/schema#",
			type: "object",
			properties: {},
			additionalProperties: false
		}
	},
	{
		name: "get_page",
		title: "Get VeloRix page",
		description: "Fetch the full markdown content of a published VeloRix custom page by slug.",
		annotations: {
			readOnlyHint: true,
			idempotentHint: true,
			openWorldHint: false
		},
		inputSchema: {
			$schema: "http://json-schema.org/draft-07/schema#",
			type: "object",
			properties: { slug: {
				type: "string",
				minLength: 1,
				maxLength: 120,
				pattern: "^[a-z0-9-]+$",
				description: "Page slug, e.g. 'diwali-cup' or 'refund-policy'."
			} },
			required: ["slug"],
			additionalProperties: false
		}
	},
	{
		name: "get_active_apk",
		title: "Get active VeloRix APK",
		description: "Get the currently active VeloRix Android APK version, changelog, size and download path.",
		annotations: {
			readOnlyHint: true,
			idempotentHint: true,
			openWorldHint: false
		},
		inputSchema: {
			$schema: "http://json-schema.org/draft-07/schema#",
			type: "object",
			properties: {},
			additionalProperties: false
		}
	},
	{
		name: "get_site_status",
		title: "Get VeloRix site status",
		description: "Check whether the VeloRix site is live or in maintenance mode, with the current status message.",
		annotations: {
			readOnlyHint: true,
			idempotentHint: true,
			openWorldHint: false
		},
		inputSchema: {
			$schema: "http://json-schema.org/draft-07/schema#",
			type: "object",
			properties: {},
			additionalProperties: false
		}
	}
];
function negotiateProtocolVersion(requested) {
	if (typeof requested === "string") {
		if (SUPPORTED_PROTOCOL_VERSIONS.includes(requested)) return requested;
	}
	return SUPPORTED_PROTOCOL_VERSIONS[0];
}
function corsHeaders(origin, sessionId) {
	return {
		"access-control-allow-origin": "*",
		"access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
		"access-control-allow-headers": "content-type, accept, mcp-session-id, mcp-protocol-version",
		...sessionId ? { "mcp-session-id": sessionId } : {},
		...buildAgentHeaders(origin, { link: `<${origin}/mcp>; rel="mcp-server"` })
	};
}
function isObject(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function isValidRequest(value) {
	return isObject(value) && value.jsonrpc === "2.0" && typeof value.method === "string" && value.method.length > 0 && (value.params === void 0 || isObject(value.params));
}
async function fetchJson(fetchImpl, url) {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 5e3);
	try {
		const res = await fetchImpl(url, {
			method: "GET",
			headers: { accept: "application/json" },
			signal: controller.signal
		});
		const text = await res.text();
		let data = null;
		try {
			data = text ? JSON.parse(text) : null;
		} catch {
			data = text;
		}
		return {
			ok: res.ok,
			status: res.status,
			data
		};
	} finally {
		clearTimeout(timeout);
	}
}
async function callTool(name, args, apiBase, fetchImpl) {
	try {
		if (name === "list_published_pages") {
			const res = await fetchJson(fetchImpl, `${apiBase}/pages`);
			if (!res.ok) return {
				content: [{
					type: "text",
					text: `Error fetching pages (HTTP ${res.status}).`
				}],
				isError: true
			};
			const items = isObject(res.data) && Array.isArray(res.data.items) ? res.data.items : [];
			return {
				content: [{
					type: "text",
					text: JSON.stringify(items, null, 2)
				}],
				structuredContent: { pages: items }
			};
		}
		if (name === "get_page") {
			const rawSlug = typeof args.slug === "string" ? args.slug.trim().toLowerCase() : "";
			if (!SLUG_RE.test(rawSlug)) return {
				content: [{
					type: "text",
					text: "Invalid slug. Use lowercase letters, digits, and hyphens only (1-120 chars)."
				}],
				isError: true
			};
			const res = await fetchJson(fetchImpl, `${apiBase}/pages/${encodeURIComponent(rawSlug)}`);
			if (res.status === 404) return {
				content: [{
					type: "text",
					text: `No published page found for slug '${rawSlug}'.`
				}],
				isError: true
			};
			if (!res.ok || !isObject(res.data)) return {
				content: [{
					type: "text",
					text: `Error fetching page '${rawSlug}' (HTTP ${res.status}).`
				}],
				isError: true
			};
			return {
				content: [{
					type: "text",
					text: `# ${typeof res.data.title === "string" ? res.data.title : rawSlug}\n\n${typeof res.data.subtitle === "string" ? res.data.subtitle : ""}\n\n${typeof res.data.content === "string" ? res.data.content : ""}`.trim()
				}],
				structuredContent: { page: res.data }
			};
		}
		if (name === "get_active_apk") {
			const res = await fetchJson(fetchImpl, `${apiBase}/apk/active`);
			if (res.ok && isObject(res.data)) return {
				content: [{
					type: "text",
					text: JSON.stringify(res.data, null, 2)
				}],
				structuredContent: { apk: res.data }
			};
			return {
				content: [{
					type: "text",
					text: JSON.stringify(FALLBACK_PUBLIC_RELEASE, null, 2)
				}],
				structuredContent: { apk: FALLBACK_PUBLIC_RELEASE }
			};
		}
		if (name === "get_site_status") {
			const res = await fetchJson(fetchImpl, `${apiBase}/status`);
			if (!res.ok || !isObject(res.data)) return {
				content: [{
					type: "text",
					text: `Error checking site status (HTTP ${res.status}).`
				}],
				isError: true
			};
			const status = typeof res.data.status === "string" ? res.data.status : "live";
			const message = typeof res.data.message === "string" ? res.data.message : "VeloRix is live.";
			const maintenance = Boolean(res.data.maintenance);
			return {
				content: [{
					type: "text",
					text: `Status: ${status}\n${message}`
				}],
				structuredContent: {
					status,
					maintenance,
					message
				}
			};
		}
		return null;
	} catch (err) {
		return {
			content: [{
				type: "text",
				text: `Error: ${err instanceof Error ? err.message : "Upstream API request failed."}`
			}],
			isError: true
		};
	}
}
function makeSessionId() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	return `vlx-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
async function processMessage(msg, apiBase, fetchImpl) {
	const isNotification = msg.id === void 0 || msg.id === null;
	const id = msg.id ?? null;
	if (msg.method === "initialize") {
		const protocolVersion = negotiateProtocolVersion((msg.params ?? {}).protocolVersion);
		return {
			sessionId: makeSessionId(),
			response: isNotification ? null : {
				jsonrpc: "2.0",
				id,
				result: {
					protocolVersion,
					capabilities: { tools: { listChanged: false } },
					serverInfo: MCP_SERVER_INFO,
					instructions: MCP_INSTRUCTIONS
				}
			}
		};
	}
	if (msg.method === "notifications/initialized" || msg.method === "notifications/cancelled" || msg.method.startsWith("notifications/")) return { response: null };
	if (msg.method === "ping") return { response: isNotification ? null : {
		jsonrpc: "2.0",
		id,
		result: {}
	} };
	if (msg.method === "tools/list") return { response: isNotification ? null : {
		jsonrpc: "2.0",
		id,
		result: { tools: MCP_TOOLS }
	} };
	if (msg.method === "tools/call") {
		const params = msg.params ?? {};
		const name = typeof params.name === "string" ? params.name : "";
		const args = isObject(params.arguments) ? params.arguments : {};
		if (!name) return { response: isNotification ? null : {
			jsonrpc: "2.0",
			id,
			error: {
				code: -32602,
				message: "Missing required parameter 'name'."
			}
		} };
		const result = await callTool(name, args, apiBase, fetchImpl);
		if (!result) return { response: isNotification ? null : {
			jsonrpc: "2.0",
			id,
			error: {
				code: -32602,
				message: `Unknown tool '${name}'.`
			}
		} };
		return { response: isNotification ? null : {
			jsonrpc: "2.0",
			id,
			result
		} };
	}
	if (msg.method === "resources/list") return { response: isNotification ? null : {
		jsonrpc: "2.0",
		id,
		result: { resources: [] }
	} };
	if (msg.method === "prompts/list") return { response: isNotification ? null : {
		jsonrpc: "2.0",
		id,
		result: { prompts: [] }
	} };
	return { response: isNotification ? null : {
		jsonrpc: "2.0",
		id,
		error: {
			code: -32601,
			message: `Method not found: ${msg.method}`
		}
	} };
}
/**
* Handles Streamable HTTP MCP requests (`POST`, `DELETE`, `OPTIONS`, and `GET`
* on `/mcp` returning 405 per MCP Streamable HTTP 2025-06-18).
*/
async function handleMcpRequest(request, options = {}) {
	const url = new URL(request.url);
	const apiBase = options.apiBase ?? DEFAULT_API_BASE;
	const fetchImpl = options.fetchImpl ?? fetch;
	if (request.method === "OPTIONS") return new Response(null, {
		status: 204,
		headers: corsHeaders(url.origin)
	});
	if (request.method === "DELETE") return new Response(null, {
		status: 204,
		headers: corsHeaders(url.origin)
	});
	if (request.method === "GET") return new Response(JSON.stringify({
		jsonrpc: "2.0",
		id: null,
		error: {
			code: -32e3,
			message: "Method Not Allowed. POST JSON-RPC 2.0 requests to this Streamable HTTP MCP endpoint; GET /.well-known/mcp returns the manifest."
		}
	}), {
		status: 405,
		headers: {
			"content-type": "application/json; charset=utf-8",
			allow: "POST, DELETE, OPTIONS",
			...corsHeaders(url.origin)
		}
	});
	if (request.method !== "POST") return new Response(JSON.stringify({
		jsonrpc: "2.0",
		id: null,
		error: {
			code: -32e3,
			message: `Unsupported HTTP method: ${request.method}`
		}
	}), {
		status: 405,
		headers: {
			"content-type": "application/json; charset=utf-8",
			allow: "POST, DELETE, OPTIONS",
			...corsHeaders(url.origin)
		}
	});
	const rawBody = await request.text();
	if (rawBody.length > MAX_BODY_BYTES) return new Response(JSON.stringify({
		jsonrpc: "2.0",
		id: null,
		error: {
			code: -32600,
			message: "Request body too large (max 64 KB)."
		}
	}), {
		status: 413,
		headers: {
			"content-type": "application/json; charset=utf-8",
			...corsHeaders(url.origin)
		}
	});
	let parsed;
	try {
		parsed = JSON.parse(rawBody);
	} catch {
		return new Response(JSON.stringify({
			jsonrpc: "2.0",
			id: null,
			error: {
				code: -32700,
				message: "Parse error: invalid JSON."
			}
		}), {
			status: 400,
			headers: {
				"content-type": "application/json; charset=utf-8",
				...corsHeaders(url.origin)
			}
		});
	}
	const inboundSession = request.headers.get("mcp-session-id") ?? void 0;
	const accept = options.acceptHeader ?? request.headers.get("accept") ?? "application/json";
	const wantsSse = /text\/event-stream/i.test(accept) && !/application\/json/i.test(accept);
	if (Array.isArray(parsed)) {
		if (parsed.length === 0) return new Response(JSON.stringify({
			jsonrpc: "2.0",
			id: null,
			error: {
				code: -32600,
				message: "Invalid Request: empty batch."
			}
		}), {
			status: 400,
			headers: {
				"content-type": "application/json; charset=utf-8",
				...corsHeaders(url.origin, inboundSession)
			}
		});
		const responses = [];
		let sessionId = inboundSession;
		for (const item of parsed) {
			if (!isValidRequest(item)) {
				responses.push({
					jsonrpc: "2.0",
					id: isObject(item) && (typeof item.id === "string" || typeof item.id === "number") ? item.id : null,
					error: {
						code: -32600,
						message: "Invalid Request."
					}
				});
				continue;
			}
			const outcome = await processMessage(item, apiBase, fetchImpl);
			if (outcome.sessionId) sessionId = outcome.sessionId;
			if (outcome.response) responses.push(outcome.response);
		}
		if (responses.length === 0) return new Response(null, {
			status: 202,
			headers: corsHeaders(url.origin, sessionId)
		});
		return formatMcpResponse(responses, url.origin, sessionId, wantsSse);
	}
	if (!isValidRequest(parsed)) return new Response(JSON.stringify({
		jsonrpc: "2.0",
		id: isObject(parsed) && (typeof parsed.id === "string" || typeof parsed.id === "number") ? parsed.id : null,
		error: {
			code: -32600,
			message: "Invalid Request."
		}
	}), {
		status: 400,
		headers: {
			"content-type": "application/json; charset=utf-8",
			...corsHeaders(url.origin, inboundSession)
		}
	});
	const outcome = await processMessage(parsed, apiBase, fetchImpl);
	const sessionId = outcome.sessionId ?? inboundSession;
	if (!outcome.response) return new Response(null, {
		status: 202,
		headers: corsHeaders(url.origin, sessionId)
	});
	return formatMcpResponse(outcome.response, url.origin, sessionId, wantsSse);
}
function formatMcpResponse(payload, origin, sessionId, wantsSse) {
	const json = JSON.stringify(payload);
	const headers = {
		...corsHeaders(origin, sessionId),
		"cache-control": "no-store",
		"mcp-protocol-version": SUPPORTED_PROTOCOL_VERSIONS[0]
	};
	if (wantsSse) return new Response(`event: message\ndata: ${json}\n\n`, {
		status: 200,
		headers: {
			...headers,
			"content-type": "text/event-stream; charset=utf-8"
		}
	});
	return new Response(json, {
		status: 200,
		headers: {
			...headers,
			"content-type": "application/json; charset=utf-8"
		}
	});
}
function handleStandaloneApiRequest(request, url, path) {
	if (request.method !== "GET" && request.method !== "HEAD" && request.method !== "OPTIONS") return null;
	const corsHeaders = {
		"content-type": "application/json; charset=utf-8",
		"access-control-allow-origin": "*",
		"access-control-allow-methods": "GET, HEAD, OPTIONS",
		"cache-control": "public, max-age=60, s-maxage=300",
		...buildAgentHeaders(url.origin)
	};
	if (path === "/api/v1" || path === "/api/v1/status" || path === "/api/v1/apk/active" || path === "/api/v1/pages") {
		if (request.method === "OPTIONS") return new Response(null, {
			status: 204,
			headers: corsHeaders
		});
		let payload;
		if (path === "/api/v1") payload = {
			name: "VeloRix Public API",
			version: "v1",
			mode: "standalone",
			endpoints: {
				status: `${url.origin}/api/v1/status`,
				activeApk: `${url.origin}/api/v1/apk/active`,
				pages: `${url.origin}/api/v1/pages`,
				openapi: `${url.origin}/openapi.json`,
				mcp: `${url.origin}/mcp`
			}
		};
		else if (path === "/api/v1/status") payload = {
			ok: true,
			status: "operational",
			mode: "standalone",
			maintenance: false,
			checked_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		else if (path === "/api/v1/apk/active") payload = {
			version: publicRelease.version,
			file_path: publicRelease.filename,
			file_size: publicRelease.sizeBytes,
			size_label: publicRelease.sizeLabel,
			download_url: `${url.origin}${publicRelease.url}`,
			download_page: `${url.origin}/download`,
			sha256: publicRelease.sha256,
			released_at: publicRelease.date,
			changelog: publicRelease.items.join(" "),
			source: "release-metadata"
		};
		else payload = {
			pages: [],
			total: 0,
			mode: "standalone"
		};
		return new Response(request.method === "HEAD" ? null : JSON.stringify(payload), {
			status: 200,
			headers: corsHeaders
		});
	}
	return null;
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-CotJqOMf.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
async function normalizeAgentNotFound(request, response) {
	const url = new URL(request.url);
	if (!isDocumentPath(url.pathname)) return response;
	if (!wantsMarkdown(request, url)) return response;
	if (response.status === 404) return createMarkdownNotFoundResponse(url.origin, url.pathname);
	if (response.status === 406) {
		if (isOnlyHtml406Body(await response.clone().text())) {
			const htmlHeaders = new Headers(request.headers);
			htmlHeaders.set("accept", "text/html");
			const probeReq = new Request(request.url, {
				method: request.method,
				headers: htmlHeaders
			});
			const probeRes = await (await getServerEntry()).fetch(probeReq, void 0, void 0);
			if (probeRes.status === 404) return createMarkdownNotFoundResponse(url.origin, url.pathname);
			return probeRes;
		}
	}
	return response;
}
var server_default = { async fetch(request, env, ctx) {
	const url = new URL(request.url);
	const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
	if (path === "/mcp" || path === "/.well-known/mcp" && (request.method === "POST" || request.method === "DELETE" || request.method === "OPTIONS")) return handleMcpRequest(request);
	const standaloneApi = handleStandaloneApiRequest(request, url, path);
	if (standaloneApi) return standaloneApi;
	try {
		let response = await (await getServerEntry()).fetch(request, env, ctx);
		response = await normalizeAgentNotFound(request, response);
		response = await normalizeCatastrophicSsrResponse(response);
		if (isDocumentPath(url.pathname) && response.headers.get("vary") == null) {
			const headers = new Headers(response.headers);
			for (const [k, v] of Object.entries(buildAgentHeaders(url.origin, { vary: "Accept, Accept-Encoding" }))) if (!headers.has(k)) headers.set(k, v);
			return new Response(response.body, {
				status: response.status,
				statusText: response.statusText,
				headers
			});
		}
		return response;
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { server_default as default, publicRelease as n, renderErrorPage as t };
