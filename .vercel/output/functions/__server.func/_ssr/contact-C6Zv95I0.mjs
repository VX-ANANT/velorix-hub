import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { M as Mail, O as Instagram } from "./router-compat-FvVJgRNK.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as useScrollToTop } from "./useScrollToTop-DxWZusjn.mjs";
import { n as Navbar, t as Footer } from "./Footer-DPCUva5i.mjs";
import { t as BackButton } from "./BackButton-CrP-1-Bq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-C6Zv95I0.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/Contact.tsx";
var XIcon = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	viewBox: "0 0 24 24",
	className: "w-6 h-6 fill-current",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 9,
	columnNumber: 3
}, void 0);
var Contact = () => {
	useScrollToTop();
	const contactMethods = [{
		icon: Mail,
		title: "Email",
		description: "Send us an email anytime",
		value: "service.veloxyra@gmail.com",
		href: "mailto:service.veloxyra@gmail.com"
	}, {
		icon: Instagram,
		title: "Instagram",
		description: "Follow us for updates",
		value: "@velorix_tournaments",
		href: "https://www.instagram.com/velorix_tournaments"
	}];
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: .1,
				delayChildren: .2
			}
		}
	};
	const itemVariants = {
		hidden: {
			opacity: 0,
			y: 20
		},
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: .5,
				ease: "easeOut"
			}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 59,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 60,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "pt-28 pb-16 relative z-10",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "container mx-auto px-4 max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackButton, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 11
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
							transition: { duration: .5 },
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-4xl font-bold text-foreground mb-4",
								children: "Contact Us"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-muted-foreground mb-12 text-lg",
								children: "Have questions or feedback? We'd love to hear from you."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 73,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 65,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							className: "grid gap-4",
							variants: containerVariants,
							initial: "hidden",
							animate: "visible",
							children: [contactMethods.map((method) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.a, {
								href: method.href,
								target: method.href.startsWith("http") ? "_blank" : void 0,
								rel: method.href.startsWith("http") ? "noopener noreferrer" : void 0,
								className: "flex items-center gap-4 p-6 glass-card hover:border-primary/50 transition-all group",
								variants: itemVariants,
								whileHover: {
									scale: 1.02,
									y: -4
								},
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
									className: "w-12 h-12 rounded-lg bg-accent/80 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative",
									whileHover: { rotate: 5 },
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 98,
										columnNumber: 19
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(method.icon, { className: "w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors relative z-10" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 99,
										columnNumber: 19
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 94,
									columnNumber: 17
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "font-semibold text-foreground group-hover:text-primary transition-colors",
										children: method.title
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 102,
										columnNumber: 19
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-sm text-muted-foreground",
										children: method.description
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 103,
										columnNumber: 19
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-primary text-sm mt-1",
										children: method.value
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 104,
										columnNumber: 19
									}, void 0)
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 101,
									columnNumber: 17
								}, void 0)]
							}, method.title, true, {
								fileName: _jsxFileName,
								lineNumber: 85,
								columnNumber: 15
							}, void 0)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.a, {
								href: "https://x.com/Anant__sgh",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center gap-4 p-6 glass-card hover:border-primary/50 transition-all group",
								variants: itemVariants,
								whileHover: {
									scale: 1.02,
									y: -4
								},
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
									className: "w-12 h-12 rounded-lg bg-accent/80 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative",
									whileHover: { rotate: 5 },
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 122,
										columnNumber: 17
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-muted-foreground group-hover:text-primary transition-colors relative z-10",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(XIcon, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 124,
											columnNumber: 19
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 123,
										columnNumber: 17
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 118,
									columnNumber: 15
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "font-semibold text-foreground group-hover:text-primary transition-colors",
										children: "X (Twitter)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 128,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-sm text-muted-foreground",
										children: "Follow for announcements"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 129,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-primary text-sm mt-1",
										children: "@Anant__sgh"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 130,
										columnNumber: 17
									}, void 0)
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 127,
									columnNumber: 15
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 110,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 78,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							className: "mt-12 p-8 glass-card border-primary/20",
							initial: {
								opacity: 0,
								y: 20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .6,
								duration: .5
							},
							whileHover: { scale: 1.02 },
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-xl font-semibold text-foreground mb-3",
								children: "Response Time"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 142,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-muted-foreground",
								children: "We typically respond to all inquiries within 24-48 hours. For urgent matters related to ongoing tournaments, please mention \"URGENT\" in your subject line."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 143,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 135,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 61,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 150,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 58,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = Contact;
//#endregion
export { SplitComponent as component };
