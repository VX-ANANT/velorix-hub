import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "./_libs/react.mjs";
import { C as FileText, at as useParams$1, k as Link$1, r as ArrowLeft } from "./_ssr/router-compat-FvVJgRNK.mjs";
import { a as publicDb, o as withTimeout } from "./_ssr/adminControl-C-d1isyc.mjs";
import { t as NotFound } from "./_ssr/NotFound-Dne4lnll.mjs";
import { n as Navbar, t as Footer } from "./_ssr/Footer-DPCUva5i.mjs";
import { t as Button } from "./_ssr/button-D4sceOmM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-5q0_idVU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/CustomPageView.tsx";
var CustomPageView = () => {
	const { slug } = useParams$1();
	const [page, setPage] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (!slug) return;
		let active = true;
		const load = async () => {
			const { data } = await withTimeout(publicDb.from("custom_pages").select("*").eq("slug", slug).eq("published", true).maybeSingle(), "Page took too long to load.").catch(() => ({ data: null }));
			if (!active) return;
			setPage(data ?? null);
			setLoading(false);
		};
		load();
		const channel = publicDb.channel(`custom-page-${slug}`).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "custom_pages",
			filter: `slug=eq.${slug}`
		}, load).subscribe();
		return () => {
			active = false;
			publicDb.removeChannel(channel);
		};
	}, [slug]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid min-h-screen place-items-center bg-background text-foreground",
		children: "Loading page..."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 41,
		columnNumber: 23
	}, void 0);
	if (!page) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NotFound, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 42,
		columnNumber: 21
	}, void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 46,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-30" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					variant: "ghost",
					asChild: true,
					className: "mb-8",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
						to: "/",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, { className: "h-4 w-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 24
						}, void 0), " Back home"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 11
					}, void 0)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 9
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
					className: "mx-auto max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileText, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 56,
								columnNumber: 13
							}, void 0), " VeloRix Page"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 55,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "text-4xl font-bold leading-tight text-foreground sm:text-6xl",
							children: page.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 58,
							columnNumber: 11
						}, void 0),
						page.subtitle ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-5 text-lg leading-8 text-muted-foreground",
							children: page.subtitle
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 28
						}, void 0) : null,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-10 space-y-5 text-base leading-8 text-foreground/90",
							children: page.content.split(/\n{2,}/).map((block, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: block }, index, false, {
								fileName: _jsxFileName,
								lineNumber: 62,
								columnNumber: 15
							}, void 0))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 9
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 50,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 45,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = CustomPageView;
//#endregion
export { SplitComponent as component };
