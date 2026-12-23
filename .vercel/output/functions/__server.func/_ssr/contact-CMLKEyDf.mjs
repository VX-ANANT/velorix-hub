import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { M as Mail, O as Instagram } from "./router-compat-DrZhVPAi.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as Navbar, t as Footer } from "./Footer-BupubaOK.mjs";
import { t as useScrollToTop } from "./useScrollToTop-CPj84nwc.mjs";
import { t as BackButton } from "./BackButton-B-aLpGU1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CMLKEyDf.js
var import_jsx_runtime = require_jsx_runtime();
var XIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	viewBox: "0 0 24 24",
	className: "w-6 h-6 fill-current",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "pt-28 pb-16 relative z-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container mx-auto px-4 max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 30
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: { duration: .5 },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-4xl font-bold text-foreground mb-4",
								children: "Contact Us"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-12 text-lg",
								children: "Have questions or feedback? We'd love to hear from you."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							className: "grid gap-4",
							variants: containerVariants,
							initial: "hidden",
							animate: "visible",
							children: [contactMethods.map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
								href: method.href,
								target: method.href.startsWith("http") ? "_blank" : void 0,
								rel: method.href.startsWith("http") ? "noopener noreferrer" : void 0,
								className: "flex items-center gap-4 p-6 glass-card hover:border-primary/50 transition-all group",
								variants: itemVariants,
								whileHover: {
									scale: 1.02,
									y: -4
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									className: "w-12 h-12 rounded-lg bg-accent/80 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative",
									whileHover: { rotate: 5 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(method.icon, { className: "w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors relative z-10" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold text-foreground group-hover:text-primary transition-colors",
										children: method.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: method.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary text-sm mt-1",
										children: method.value
									})
								] })]
							}, method.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
								href: "https://x.com/Anant__sgh",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center gap-4 p-6 glass-card hover:border-primary/50 transition-all group",
								variants: itemVariants,
								whileHover: {
									scale: 1.02,
									y: -4
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									className: "w-12 h-12 rounded-lg bg-accent/80 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative",
									whileHover: { rotate: 5 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-primary/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground group-hover:text-primary transition-colors relative z-10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XIcon, {})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-semibold text-foreground group-hover:text-primary transition-colors",
										children: "X (Twitter)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Follow for announcements"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary text-sm mt-1",
										children: "@Anant__sgh"
									})
								] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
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
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-semibold text-foreground mb-3",
								children: "Response Time"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "We typically respond to all inquiries within 24-48 hours. For urgent matters related to ongoing tournaments, please mention \"URGENT\" in your subject line."
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = Contact;
//#endregion
export { SplitComponent as component };
