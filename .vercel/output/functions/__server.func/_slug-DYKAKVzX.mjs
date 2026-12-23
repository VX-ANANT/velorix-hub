import { c as require_jsx_runtime } from "./_libs/@radix-ui/react-collection+[...].mjs";
import { Q as Users, a as ArrowUpRight, at as useParams$1, h as Clock, k as Link$1, r as ArrowLeft, u as Calendar } from "./_ssr/router-compat-DrZhVPAi.mjs";
import { s as motion } from "./_libs/framer-motion+[...].mjs";
import { t as NotFound } from "./_ssr/NotFound-DfbjszAx.mjs";
import { n as Navbar, t as Footer } from "./_ssr/Footer-BupubaOK.mjs";
import { n as ROUTE_KEYWORDS, s as SITE_OG_IMAGE, u as SITE_URL } from "./_ssr/seo-CO_EVBY1.mjs";
import { n as getPostBySlug, t as blogPosts } from "./_ssr/blogPosts-PlTcQeP5.mjs";
import { t as useScrollToTop } from "./_ssr/useScrollToTop-CPj84nwc.mjs";
import { t as useSeo } from "./_ssr/useSeo-ByPBKYph.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DYKAKVzX.js
var import_jsx_runtime = require_jsx_runtime();
var ease = [
	.25,
	.46,
	.45,
	.94
];
var renderBlock = (block, i) => {
	switch (block.type) {
		case "h2": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-12 mb-4 text-2xl font-bold text-foreground scroll-mt-24",
			children: block.text
		}, i);
		case "h3": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-8 mb-3 text-xl font-semibold text-foreground",
			children: block.text
		}, i);
		case "p": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
			children: block.text
		}, i);
		case "ul": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mb-6 space-y-2.5",
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 text-[15px] leading-[1.8] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
			}, item))
		}, i);
		case "ol": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mb-6 space-y-3",
			children: block.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-3 text-[15px] leading-[1.8] text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-xs font-semibold text-primary",
					children: idx + 1
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
			}, item))
		}, i);
		case "quote": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
			className: "my-8 rounded-r-xl border-l-2 border-primary bg-card/60 px-5 py-4 text-[15px] italic leading-[1.8] text-foreground/90",
			children: block.text
		}, i);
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
	if (!post) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/blog",
						className: "group mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 transition-transform group-hover:-translate-x-1" }), "All articles"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-4 inline-block rounded-full border border-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary",
								children: post.tag
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl",
								children: post.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-5 text-base leading-relaxed text-muted-foreground",
								children: post.excerpt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5" }), post.author]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
											dateTime: post.isoDate,
											children: post.date
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
											post.readTime,
											" read"
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.article, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							duration: .5,
							delay: .1
						},
						children: post.body.map(renderBlock)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-16 border-t border-border pt-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-5 text-lg font-semibold text-foreground",
							children: "Keep reading"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-3",
							children: related.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: `/blog/${r.slug}`,
								className: "group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/25",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-primary",
									children: r.tag
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 flex items-start gap-1 text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary",
									children: [r.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" })]
								})]
							}, r.slug))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = BlogPost;
//#endregion
export { SplitComponent as component };
