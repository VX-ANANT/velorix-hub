import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { E as Home, R as RotateCcw, k as Link$1 } from "./router-compat-FvVJgRNK.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as AnimatedButton } from "./animated-button-BbRbPcdU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ErrorTemplate-B0u0QuGm.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/ErrorTemplate.tsx";
var ErrorTemplate = ({ code, badge, Icon, title, description, errorTag, primaryHref = "/", primaryLabel = "Respawn at Home", secondaryAction = "back", secondaryLabel = "Go Back", extra }) => {
	const handleSecondary = () => {
		if (secondaryAction === "reload") window.location.reload();
		else window.history.back();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[160px]" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 42,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-40" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative z-10 text-center max-w-xl",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
					initial: {
						opacity: 0,
						scale: .85
					},
					animate: {
						opacity: 1,
						scale: 1
					},
					transition: {
						duration: .6,
						ease: [
							.25,
							.46,
							.45,
							.94
						]
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, { className: "w-3.5 h-3.5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 52,
								columnNumber: 13
							}, void 0), badge]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "text-[7rem] sm:text-[10rem] leading-none font-black text-gradient text-glow tracking-tighter",
							children: code
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "mt-2 text-2xl sm:text-3xl font-bold text-foreground",
							children: title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-4 text-muted-foreground max-w-md mx-auto",
							children: description
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 61,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 flex flex-col sm:flex-row gap-3 justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
								to: primaryHref,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
									variant: "hero",
									size: "lg",
									className: "pulse-glow w-full sm:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Home, { className: "w-4 h-4" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 66,
										columnNumber: 17
									}, void 0), primaryLabel]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 65,
									columnNumber: 15
								}, void 0)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 64,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								onClick: handleSecondary,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
									variant: "heroOutline",
									size: "lg",
									className: "w-full sm:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RotateCcw, { className: "w-4 h-4" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 72,
										columnNumber: 17
									}, void 0), secondaryLabel]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 71,
									columnNumber: 15
								}, void 0)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 11
						}, void 0),
						extra,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-10 text-xs text-muted-foreground/60 font-mono",
							children: errorTag
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 80,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 41,
		columnNumber: 5
	}, void 0);
};
//#endregion
export { ErrorTemplate as t };
