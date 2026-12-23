import { r as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { C as FileText, at as useParams$1, k as Link$1, r as ArrowLeft } from "./_ssr/router-compat-DrZhVPAi.mjs";
import { o as publicDb, r as isBackendEnabled, s as withTimeout } from "./_ssr/adminControl-CbHMYdG8.mjs";
import { t as NotFound } from "./_ssr/NotFound-DfbjszAx.mjs";
import { n as Navbar, t as Footer } from "./_ssr/Footer-BupubaOK.mjs";
import { t as Button } from "./_ssr/button-BmFvWDes.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-ChiScAM9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CustomPageView = () => {
	const { slug } = useParams$1();
	const [page, setPage] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(() => isBackendEnabled && Boolean(slug));
	(0, import_react.useEffect)(() => {
		if (!slug || !isBackendEnabled) return;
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
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background text-foreground",
		children: "Loading page..."
	});
	if (!page) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					asChild: true,
					className: "mb-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back home"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mx-auto max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " VeloRix Page"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-4xl font-bold leading-tight text-foreground sm:text-6xl",
							children: page.title
						}),
						page.subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-lg leading-8 text-muted-foreground",
							children: page.subtitle
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 space-y-5 text-base leading-8 text-foreground/90",
							children: page.content.split(/\n{2,}/).map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block }, index))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = CustomPageView;
//#endregion
export { SplitComponent as component };
