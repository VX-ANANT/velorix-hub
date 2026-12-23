import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { F as Package, G as Sparkles, V as Shield, c as Bug$1, k as Link$1, nt as Zap, r as ArrowLeft } from "./router-compat-FvVJgRNK.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as useScrollToTop } from "./useScrollToTop-DxWZusjn.mjs";
import { t as publicRelease } from "./releases-iu9qpLsW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/changelog-DMmuoi-L.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/Changelog.tsx";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-background relative",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 74,
			columnNumber: 7
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4 pt-28 pb-20 relative z-10 max-w-3xl",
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
							lineNumber: 79,
							columnNumber: 13
						}, void 0), "Back to home"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 78,
						columnNumber: 11
					}, void 0)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 77,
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
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
						className: "text-4xl sm:text-5xl font-bold mb-3 text-foreground",
						children: "Changelog"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 85,
						columnNumber: 11
					}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-muted-foreground text-lg mb-16",
						children: "What's new and improved in VeloRix."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 86,
						columnNumber: 11
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 84,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-[7px] top-2 bottom-0 w-px bg-border" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 91,
						columnNumber: 11
					}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "space-y-14",
						children: changelog.map((entry, i) => {
							const tag = tagConfig[entry.tag];
							const TagIcon = tag.icon;
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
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
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-primary bg-background z-10" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 107,
										columnNumber: 19
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-center gap-3 mb-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-xs text-muted-foreground font-mono",
											children: entry.date
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 110,
											columnNumber: 21
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: `inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${tag.color}`,
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TagIcon, { className: "w-3 h-3" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 112,
												columnNumber: 23
											}, void 0), entry === publicRelease ? "Public" : "Private beta"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 111,
											columnNumber: 21
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 109,
										columnNumber: 19
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "text-xl font-semibold text-foreground mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-muted-foreground font-mono text-sm mr-2",
											children: entry === publicRelease ? entry.version : `v${entry.version}`
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 118,
											columnNumber: 21
										}, void 0), entry.title]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 117,
										columnNumber: 19
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
										className: "space-y-2 mt-4",
										children: entry.items.map((item, j) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.li, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 132,
												columnNumber: 25
											}, void 0), item]
										}, j, true, {
											fileName: _jsxFileName,
											lineNumber: 124,
											columnNumber: 23
										}, void 0))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 122,
										columnNumber: 19
									}, void 0)
								]
							}, entry.version, true, {
								fileName: _jsxFileName,
								lineNumber: 98,
								columnNumber: 17
							}, void 0);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 93,
						columnNumber: 11
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 89,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 76,
			columnNumber: 7
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 73,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = Changelog;
//#endregion
export { SplitComponent as component };
