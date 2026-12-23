import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { U as ShieldCheck, i as ArrowRight, x as Download } from "./router-compat-DrZhVPAi.mjs";
import { t as AnimatedButton } from "./animated-button-Bmck6KXV.mjs";
import { n as Navbar, r as playDownloadSound, t as Footer } from "./Footer-BupubaOK.mjs";
import { n as publicRelease } from "./ssr.mjs";
import { t as BackButton } from "./BackButton-B-aLpGU1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/download-5qYwh_3F.js
var import_jsx_runtime = require_jsx_runtime();
var DownloadPage = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "relative min-h-screen bg-background",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "container mx-auto max-w-5xl px-4 pb-24 pt-32",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-tight text-foreground sm:text-5xl",
						children: "Download VeloRix"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-base leading-relaxed text-muted-foreground",
						children: "The first public development build is here. Grab the APK and join us on Android."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary",
							children: "Public"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: publicRelease.date
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 text-2xl font-semibold text-foreground",
						children: publicRelease.version
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-6 grid grid-cols-2 gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted-foreground",
							children: "APK size"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-xl font-semibold text-foreground",
							children: publicRelease.sizeLabel
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-sm text-muted-foreground",
							children: "Platform"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-xl font-semibold text-foreground",
							children: "Android 7.0+"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedButton, {
						asChild: true,
						variant: "hero",
						size: "xl",
						className: "mt-8 w-full rounded-lg sm:w-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: publicRelease.url,
							download: publicRelease.filename,
							onClick: playDownloadSound,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-5 w-5" }),
								" Download APK ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm opacity-80",
									children: ["· ", publicRelease.sizeLabel]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted-foreground",
						children: "Development build — some features may still change."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/changelog",
						className: "mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary",
						children: ["Release history ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "bg-card p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-semibold text-foreground",
							children: "Install on Android"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "mt-6 list-decimal space-y-5 pl-5 text-base leading-relaxed text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Download the APK using the button." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open the downloaded file. If Android asks, allow your browser to install apps from this source." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tap Install, then open VeloRix. You can turn that permission off again afterwards." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-1 h-5 w-5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground",
								children: "No account is needed to download. Earlier private betas are not offered here."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "mt-6 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "min-h-11 cursor-pointer py-3 text-foreground",
									children: "Verify this file"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2",
									children: "SHA-256"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "mt-2 block break-all text-xs",
									children: publicRelease.sha256
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3",
									children: [publicRelease.sizeBytes.toLocaleString("en-IN"), " bytes"]
								})
							]
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	]
});
var SplitComponent = DownloadPage;
//#endregion
export { SplitComponent as component };
