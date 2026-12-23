import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { E as Home, R as RotateCcw, k as Link$1 } from "./router-compat-DrZhVPAi.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as AnimatedButton } from "./animated-button-Bmck6KXV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ErrorTemplate-B6u7rTOf.js
var import_jsx_runtime = require_jsx_runtime();
var ErrorTemplate = ({ code, badge, Icon, title, description, errorTag, primaryHref = "/", primaryLabel = "Respawn at Home", secondaryAction = "back", secondaryLabel = "Go Back", extra }) => {
	const handleSecondary = () => {
		if (secondaryAction === "reload") window.location.reload();
		else window.history.back();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[160px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 text-center max-w-xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), badge]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-[7rem] sm:text-[10rem] leading-none font-black text-gradient text-glow tracking-tighter",
							children: code
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-2xl sm:text-3xl font-bold text-foreground",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground max-w-md mx-auto",
							children: description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col sm:flex-row gap-3 justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: primaryHref,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedButton, {
									variant: "hero",
									size: "lg",
									className: "pulse-glow w-full sm:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home, { className: "w-4 h-4" }), primaryLabel]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleSecondary,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedButton, {
									variant: "heroOutline",
									size: "lg",
									className: "w-full sm:w-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), secondaryLabel]
								})
							})]
						}),
						extra,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-10 text-xs text-muted-foreground/60 font-mono",
							children: errorTag
						})
					]
				})
			})
		]
	});
};
//#endregion
export { ErrorTemplate as t };
