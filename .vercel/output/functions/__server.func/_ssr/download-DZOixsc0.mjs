import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { U as ShieldCheck, i as ArrowRight, x as Download } from "./router-compat-FvVJgRNK.mjs";
import { t as AnimatedButton } from "./animated-button-BbRbPcdU.mjs";
import { n as Navbar, r as playDownloadSound, t as Footer } from "./Footer-DPCUva5i.mjs";
import { t as publicRelease } from "./releases-iu9qpLsW.mjs";
import { t as BackButton } from "./BackButton-CrP-1-Bq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/download-DZOixsc0.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/Download.tsx";
var DownloadPage = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	className: "relative min-h-screen bg-background",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 12,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
			className: "container mx-auto max-w-5xl px-4 pb-24 pt-32",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackButton, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
						className: "font-display text-4xl leading-tight text-foreground sm:text-5xl",
						children: "Download VeloRix"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 17,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-5 max-w-md text-base leading-relaxed text-muted-foreground",
						children: "The first public development build is here. Grab the APK and join us on Android."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary",
							children: "Public"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 20,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-sm text-muted-foreground",
							children: publicRelease.date
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 21,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "mt-4 text-2xl font-semibold text-foreground",
						children: publicRelease.version
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
						className: "mt-6 grid grid-cols-2 gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
							className: "text-sm text-muted-foreground",
							children: "APK size"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 25,
							columnNumber: 18
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
							className: "mt-1 text-xl font-semibold text-foreground",
							children: publicRelease.sizeLabel
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 25,
							columnNumber: 77
						}, void 0)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 25,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
							className: "text-sm text-muted-foreground",
							children: "Platform"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 26,
							columnNumber: 18
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
							className: "mt-1 text-xl font-semibold text-foreground",
							children: "Android 7.0+"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 26,
							columnNumber: 77
						}, void 0)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 26,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
						asChild: true,
						variant: "hero",
						size: "xl",
						className: "mt-8 w-full rounded-lg sm:w-auto",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: publicRelease.url,
							download: publicRelease.filename,
							onClick: playDownloadSound,
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "h-5 w-5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 29,
									columnNumber: 103
								}, void 0),
								" Download APK ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-sm opacity-80",
									children: ["· ", publicRelease.sizeLabel]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 29,
									columnNumber: 153
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 13
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Development build — some features may still change."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/changelog",
						className: "mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary",
						children: ["Release history ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-4 w-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 32,
							columnNumber: 138
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 11
					}, void 0)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 16,
					columnNumber: 9
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
					className: "bg-card p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-2xl font-semibold text-foreground",
							children: "Install on Android"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 35,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
							className: "mt-6 list-decimal space-y-5 pl-5 text-base leading-relaxed text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: "Download the APK using the button." }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 37,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: "Open the downloaded file. If Android asks, allow your browser to install apps from this source." }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 38,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: "Tap Install, then open VeloRix. You can turn that permission off again afterwards." }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 39,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 36,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "mt-1 h-5 w-5 shrink-0 text-primary" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 41,
								columnNumber: 56
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm leading-relaxed text-muted-foreground",
								children: "No account is needed to download. Earlier private betas are not offered here."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 41,
								columnNumber: 118
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 41,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("details", {
							className: "mt-6 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("summary", {
									className: "min-h-11 cursor-pointer py-3 text-foreground",
									children: "Verify this file"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 42,
									columnNumber: 67
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2",
									children: "SHA-256"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 42,
									columnNumber: 159
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
									className: "mt-2 block break-all text-xs",
									children: publicRelease.sha256
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 42,
									columnNumber: 190
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3",
									children: [publicRelease.sizeBytes.toLocaleString("en-IN"), " bytes"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 42,
									columnNumber: 266
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 42,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 9
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 11,
	columnNumber: 3
}, void 0);
var SplitComponent = DownloadPage;
//#endregion
export { SplitComponent as component };
