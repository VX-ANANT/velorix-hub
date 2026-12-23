import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { F as Package, G as Sparkles, V as Shield, c as Bug$1, k as Link$1, nt as Zap, r as ArrowLeft } from "./router-compat-DrZhVPAi.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as useScrollToTop } from "./useScrollToTop-CPj84nwc.mjs";
import { n as publicRelease } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/changelog-CTJihs9E.js
var import_jsx_runtime = require_jsx_runtime();
var tagConfig = {
	feature: {
		label: "Feature",
		icon: Sparkles,
		color: "text-emerald-400 border-emerald-400/20 bg-emerald-400/10"
	},
	fix: {
		label: "Fix",
		icon: Bug$1,
		color: "text-amber-400 border-amber-400/20 bg-amber-400/10"
	},
	improvement: {
		label: "Improvement",
		icon: Zap,
		color: "text-sky-400 border-sky-400/20 bg-sky-400/10"
	},
	security: {
		label: "Security",
		icon: Shield,
		color: "text-red-400 border-red-400/20 bg-red-400/10"
	},
	release: {
		label: "Release",
		icon: Package,
		color: "text-primary border-primary/20 bg-primary/10"
	}
};
var changelog = [
	publicRelease,
	{
		version: "0.9.2",
		date: "March 28, 2026",
		title: "Pre-launch Polish",
		tag: "improvement",
		items: [
			"Improved onboarding flow with step-by-step guide",
			"Reduced APK size from 32 MB to ~25 MB",
			"Faster tournament loading with local caching",
			"Haptic feedback on key interactions"
		]
	},
	{
		version: "0.9.1",
		date: "March 15, 2026",
		title: "Security Hardening",
		tag: "security",
		items: [
			"End-to-end encryption for wallet transactions",
			"Rate limiting on authentication endpoints",
			"Anti-cheat detection improvements",
			"Session management and forced logout on suspicious activity"
		]
	},
	{
		version: "0.9.0",
		date: "March 1, 2026",
		title: "Beta Launch",
		tag: "feature",
		items: [
			"Core tournament matchmaking system",
			"In-app wallet with deposit and withdrawal",
			"Push notifications for match reminders",
			"Player profiles with match history and stats"
		]
	},
	{
		version: "0.8.0",
		date: "February 10, 2026",
		title: "Bug Fixes & Stability",
		tag: "fix",
		items: [
			"Fixed crash on low-RAM devices during matchmaking",
			"Resolved tournament timer sync issues",
			"Fixed duplicate notification bug",
			"Improved error handling for network failures"
		]
	}
];
var ease = [
	.25,
	.46,
	.45,
	.94
];
var Changelog = () => {
	useScrollToTop();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4 pt-28 pb-20 relative z-10 max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/",
						className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12 group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-1 transition-transform" }), "Back to home"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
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
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-4xl sm:text-5xl font-bold mb-3 text-foreground",
						children: "Changelog"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-lg mb-16",
						children: "What's new and improved in VeloRix."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-[7px] top-2 bottom-0 w-px bg-border" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-14",
						children: changelog.map((entry, i) => {
							const tag = tagConfig[entry.tag];
							const TagIcon = tag.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								className: "relative pl-10",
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
									margin: "-60px"
								},
								transition: {
									duration: .5,
									ease,
									delay: i * .05
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-primary bg-background z-10" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground font-mono",
											children: entry.date
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${tag.color}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TagIcon, { className: "w-3 h-3" }), entry === publicRelease ? "Public" : "Private beta"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-xl font-semibold text-foreground mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground font-mono text-sm mr-2",
											children: entry === publicRelease ? entry.version : `v${entry.version}`
										}), entry.title]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2 mt-4",
										children: entry.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
											className: "flex items-start gap-3 text-sm text-muted-foreground",
											initial: {
												opacity: 0,
												x: -10
											},
											whileInView: {
												opacity: 1,
												x: 0
											},
											viewport: { once: true },
											transition: {
												delay: .1 + j * .04,
												duration: .35,
												ease
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" }), item]
										}, j))
									})
								]
							}, entry.version);
						})
					})]
				})
			]
		})]
	});
};
var SplitComponent = Changelog;
//#endregion
export { SplitComponent as component };
