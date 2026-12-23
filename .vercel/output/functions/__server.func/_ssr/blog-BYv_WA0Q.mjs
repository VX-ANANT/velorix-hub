import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as ArrowUpRight, h as Clock, k as Link$1, r as ArrowLeft, u as Calendar } from "./router-compat-FvVJgRNK.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { i as SITE_LANGUAGE, n as ROUTE_KEYWORDS, u as SITE_URL } from "./seo-CO_EVBY1.mjs";
import { t as blogPosts } from "./blogPosts-PlTcQeP5.mjs";
import { t as useScrollToTop } from "./useScrollToTop-DxWZusjn.mjs";
import { t as useSeo } from "./useSeo-ByPBKYph.mjs";
import { n as Navbar, t as Footer } from "./Footer-DPCUva5i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog-BYv_WA0Q.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/Blog.tsx";
var tagColors = {
	Guide: "text-amber-400 border-amber-400/20",
	Strategy: "text-sky-400 border-sky-400/20",
	Engineering: "text-emerald-400 border-emerald-400/20",
	Community: "text-violet-400 border-violet-400/20"
};
var ease = [
	.25,
	.46,
	.45,
	.94
];
var Blog = () => {
	useScrollToTop();
	useSeo({
		title: "Free Fire & BGMI Esports Blog — Tournament Guides & Tips | VeloRix",
		description: "Guides on Free Fire sensitivity, Free Fire India esports, Clash Squad strategy, BGMI rotations, tournament formats, anti-cheat and building a competitive squad from the VeloRix esports desk.",
		path: "/blog",
		keywords: ROUTE_KEYWORDS.blog,
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "Blog",
			name: "VeloRix Esports Blog",
			url: `${SITE_URL}/blog`,
			inLanguage: SITE_LANGUAGE,
			publisher: { "@id": `${SITE_URL}/#organization` },
			blogPost: blogPosts.map((p) => ({
				"@type": "BlogPosting",
				headline: p.title,
				description: p.excerpt,
				datePublished: p.isoDate,
				url: `${SITE_URL}/blog/${p.slug}`
			}))
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-background relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "container mx-auto px-4 pt-28 pb-20 relative z-10 max-w-5xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						initial: {
							opacity: 0,
							x: -20
						},
						animate: {
							opacity: 1,
							x: 0
						},
						transition: {
							duration: .4,
							ease
						},
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
							to: "/",
							className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12 group",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-1 transition-transform" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 54,
								columnNumber: 13
							}, void 0), "Back to home"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 11
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						initial: {
							opacity: 0,
							y: 30
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .6,
							ease
						},
						className: "mb-14",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "text-4xl sm:text-5xl font-bold mb-3 text-foreground",
							children: "Blog"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-muted-foreground text-lg",
							children: "Guides, strategy breakdowns and engineering notes from the VeloRix team — written for players competing on real phones in real tournaments."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 61,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 59,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
						children: blogPosts.map((post, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
							initial: {
								opacity: 0,
								y: 30
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-40px"
							},
							transition: {
								duration: .5,
								ease,
								delay: i * .06
							},
							whileHover: { y: -6 },
							className: "group",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
								to: `/blog/${post.slug}`,
								className: "flex h-full flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/25 transition-all duration-300 hover:shadow-[0_4px_20px_hsl(0_0%_0%/0.5),0_0_30px_hsl(350_85%_55%/0.06)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center gap-3 mb-4",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: `text-xs font-medium px-2.5 py-0.5 rounded-full border ${tagColors[post.tag] || "text-muted-foreground border-border"}`,
											children: post.tag
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 80,
											columnNumber: 19
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 79,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 flex items-start gap-1.5",
										children: [post.title, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowUpRight, { className: "w-4 h-4 shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 translate-x-1 group-hover:translate-x-0 transition-all duration-300" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 87,
											columnNumber: 19
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 85,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3",
										children: post.excerpt
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 90,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center gap-4 text-xs text-muted-foreground mt-auto",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Calendar, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 94,
												columnNumber: 21
											}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("time", {
												dateTime: post.isoDate,
												children: post.date
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 95,
												columnNumber: 21
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 93,
											columnNumber: 19
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Clock, { className: "w-3.5 h-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 98,
												columnNumber: 21
											}, void 0), post.readTime]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 97,
											columnNumber: 19
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 92,
										columnNumber: 17
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 78,
								columnNumber: 15
							}, void 0)
						}, post.slug, false, {
							fileName: _jsxFileName,
							lineNumber: 69,
							columnNumber: 13
						}, void 0))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 108,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = Blog;
//#endregion
export { SplitComponent as component };
