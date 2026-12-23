import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { rt as useLocation$1, y as Crosshair$1 } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NotFound-DfbjszAx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RECOVERY_LINKS = [
	{
		label: "Sitemap",
		href: "/sitemap.xml",
		note: "every public URL"
	},
	{
		label: "llms.txt",
		href: "/llms.txt",
		note: "agent site index"
	},
	{
		label: "Developer docs",
		href: "/developers",
		note: "VeloRix API & MCP"
	},
	{
		label: "OpenAPI spec",
		href: "/openapi.json",
		note: "OpenAPI 3.1"
	},
	{
		label: "JSON API",
		href: "/api/v1",
		note: "read-only REST"
	},
	{
		label: "MCP handshake",
		href: "/.well-known/mcp",
		note: "Streamable HTTP"
	}
];
var MARKDOWN_BODY = `# 404 Not Found

The requested path does not exist on VeloRix Tournaments.

## Where to look next

${RECOVERY_LINKS.map((l) => `- [${l.label}](${l.href}) — ${l.note}`).join("\n")}
- [Home](/) — VeloRix Tournaments homepage

Contact: service.veloxyra@gmail.com`;
var NotFound = () => {
	const location = useLocation$1();
	(0, import_react.useEffect)(() => {
		console.error("404 Error: User attempted to access non-existent route:", location.pathname);
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
		code: "404",
		badge: "Match Not Found",
		Icon: Crosshair$1,
		title: "You've been eliminated from this page",
		description: "Looks like this lobby doesn't exist or the match already ended. Let's get you back into the game.",
		errorTag: `ERROR_CODE: ROUTE_NOT_FOUND · ${location.pathname}`,
		extra: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Where to look next",
			className: "mt-10 text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-foreground",
					children: "Where to look next"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: RECOVERY_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: link.href,
							className: "text-primary hover:underline",
							children: link.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [" — ", link.note]
						})]
					}, link.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-6 max-h-56 overflow-auto rounded-lg border border-border bg-secondary/40 p-4 text-left text-[11px] leading-relaxed text-muted-foreground whitespace-pre-wrap",
					children: MARKDOWN_BODY
				})
			]
		})
	});
};
//#endregion
export { NotFound as t };
