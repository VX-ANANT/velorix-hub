import { t as require_jsx_dev_runtime } from "./_libs/react.mjs";
import { Q as Users, a as ArrowUpRight, at as useParams$1, h as Clock, k as Link$1, r as ArrowLeft, u as Calendar } from "./_ssr/router-compat-FvVJgRNK.mjs";
import { s as motion } from "./_libs/framer-motion+[...].mjs";
import { t as NotFound } from "./_ssr/NotFound-Dne4lnll.mjs";
import { n as Navbar, t as Footer } from "./_ssr/Footer-DPCUva5i.mjs";
import { n as ROUTE_KEYWORDS, s as SITE_OG_IMAGE, u as SITE_URL } from "./_ssr/seo-CO_EVBY1.mjs";
import { n as getPostBySlug, t as blogPosts } from "./_ssr/blogPosts-PlTcQeP5.mjs";
import { t as useScrollToTop } from "./_ssr/useScrollToTop-DxWZusjn.mjs";
import { t as useSeo } from "./_ssr/useSeo-ByPBKYph.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-BJ8U9ihp.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/BlogPost.tsx";
var ease = [
	.25,
	.46,
	.45,
	.94
];
var renderBlock = (block, i) => {
	switch (block.type) {
		case "h2": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
			className: "mt-12 mb-4 text-2xl font-bold text-foreground scroll-mt-24",
			children: block.text
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, void 0);
		case "h3": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			className: "mt-8 mb-3 text-xl font-semibold text-foreground",
			children: block.text
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 9
		}, void 0);
		case "p": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
			children: block.text
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 9
		}, void 0);
		case "ul": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "mb-6 space-y-2.5",
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex gap-3 text-[15px] leading-[1.8] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": "true",
					className: "mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 15
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: item }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 15
				}, void 0)]
			}, item, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 13
			}, void 0))
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 9
		}, void 0);
		case "ol": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
			className: "mb-6 space-y-3",
			children: block.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex gap-3 text-[15px] leading-[1.8] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-xs font-semibold text-primary",
					children: idx + 1
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 15
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: item }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 15
				}, void 0)]
			}, item, true, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 13
			}, void 0))
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 9
		}, void 0);
		case "quote": return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
			className: "my-8 rounded-r-xl border-l-2 border-primary bg-card/60 px-5 py-4 text-[15px] italic leading-[1.8] text-foreground/90",
			children: block.text
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 60,
			columnNumber: 9
		}, void 0);
		default: return null;
	}
};
var BlogPost = () => {
	useScrollToTop();
	const { slug } = useParams$1();
	const post = slug ? getPostBySlug(slug) : void 0;
	const plainText = post ? post.body.map((b) => "text" in b ? b.text : b.items.join(" ")).join(" ") : "";
	useSeo({
		title: post ? `${post.title} | VeloRix Blog` : "Article not found | VeloRix",
		description: post?.excerpt ?? "VeloRix esports guides and tournament coverage.",
		path: `/blog/${slug ?? ""}`,
		keywords: post ? `${post.tag.toLowerCase()}, Free Fire, Free Fire tournaments, Free Fire India, Free Fire esports, Free Fire India esports, ${ROUTE_KEYWORDS.blog}` : ROUTE_KEYWORDS.blog,
		jsonLd: post ? {
			"@context": "https://schema.org",
			"@graph": [{
				"@type": "Article",
				"@id": `${SITE_URL}/blog/${post.slug}#article`,
				headline: post.title,
				description: post.excerpt,
				articleSection: post.tag,
				datePublished: post.isoDate,
				dateModified: post.isoDate,
				wordCount: plainText.split(/\s+/).length,
				inLanguage: "en-IN",
				image: SITE_OG_IMAGE,
				keywords: [
					"Free Fire",
					"Free Fire tournament",
					"Free Fire India tournament",
					"Free Fire esports",
					"Free Fire India esports",
					"BGMI tournament",
					"mobile esports India",
					post.tag.toLowerCase()
				],
				author: {
					"@type": "Organization",
					name: post.author,
					url: `${SITE_URL}/about`
				},
				publisher: { "@id": `${SITE_URL}/#organization` },
				mainEntityOfPage: `https://velorix-esports.tech/blog/${post.slug}`,
				speakable: {
					"@type": "SpeakableSpecification",
					cssSelector: ["h1", "article p"]
				}
			}, {
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Home",
						item: "https://velorix-esports.tech/"
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Blog",
						item: "https://velorix-esports.tech/blog"
					},
					{
						"@type": "ListItem",
						position: 3,
						name: post.title
					}
				]
			}]
		} : void 0
	});
	if (!post) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NotFound, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 136,
		columnNumber: 21
	}, void 0);
	const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-background relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 142,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 143,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "container relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
						to: "/blog",
						className: "group mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, { className: "h-4 w-4 transition-transform group-hover:-translate-x-1" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 150,
							columnNumber: 11
						}, void 0), "All articles"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 146,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.header, {
						initial: {
							opacity: 0,
							y: 24
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .5,
							ease
						},
						className: "mb-10 border-b border-border pb-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "mb-4 inline-block rounded-full border border-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary",
								children: post.tag
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 160,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl",
								children: post.title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 163,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mb-5 text-base leading-relaxed text-muted-foreground",
								children: post.excerpt
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 164,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-wrap items-center gap-4 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Users, { className: "h-3.5 w-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 167,
											columnNumber: 15
										}, void 0), post.author]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 166,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Calendar, { className: "h-3.5 w-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 171,
											columnNumber: 15
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("time", {
											dateTime: post.isoDate,
											children: post.date
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 172,
											columnNumber: 15
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 170,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Clock, { className: "h-3.5 w-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 175,
												columnNumber: 15
											}, void 0),
											post.readTime,
											" read"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 174,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 165,
								columnNumber: 11
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 154,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							duration: .5,
							delay: .1
						},
						children: post.body.map(renderBlock)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 181,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mt-16 border-t border-border pt-10",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "mb-5 text-lg font-semibold text-foreground",
							children: "Keep reading"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 190,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-4 sm:grid-cols-3",
							children: related.map((r) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
								to: `/blog/${r.slug}`,
								className: "group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/25",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xs text-primary",
									children: r.tag
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 198,
									columnNumber: 17
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2 flex items-start gap-1 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary",
									children: [r.title, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowUpRight, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 201,
										columnNumber: 19
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 199,
									columnNumber: 17
								}, void 0)]
							}, r.slug, true, {
								fileName: _jsxFileName,
								lineNumber: 193,
								columnNumber: 15
							}, void 0))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 191,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 189,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 145,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 209,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 141,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = BlogPost;
//#endregion
export { SplitComponent as component };
