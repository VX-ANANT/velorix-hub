import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { rt as useLocation$1, y as Crosshair$1 } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NotFound-Dne4lnll.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/NotFound.tsx";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
		code: "404",
		badge: "Match Not Found",
		Icon: Crosshair$1,
		title: "You've been eliminated from this page",
		description: "Looks like this lobby doesn't exist or the match already ended. Let's get you back into the game.",
		errorTag: `ERROR_CODE: ROUTE_NOT_FOUND · ${location.pathname}`,
		extra: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
			"aria-label": "Where to look next",
			className: "mt-10 text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "text-sm font-semibold text-foreground",
					children: "Where to look next"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "mt-3 grid gap-2 sm:grid-cols-2",
					children: RECOVERY_LINKS.map((link) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
						className: "text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: link.href,
							className: "text-primary hover:underline",
							children: link.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 47,
							columnNumber: 17
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-muted-foreground",
							children: [" — ", link.note]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 17
						}, void 0)]
					}, link.href, true, {
						fileName: _jsxFileName,
						lineNumber: 46,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 44,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("pre", {
					className: "mt-6 max-h-56 overflow-auto rounded-lg border border-border bg-secondary/40 p-4 text-left text-[11px] leading-relaxed text-muted-foreground whitespace-pre-wrap",
					children: MARKDOWN_BODY
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 11
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 9
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 34,
		columnNumber: 5
	}, void 0);
};
//#endregion
export { NotFound as t };
