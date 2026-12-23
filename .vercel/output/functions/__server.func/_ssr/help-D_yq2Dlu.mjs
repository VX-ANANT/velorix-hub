import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ChevronDown } from "../_libs/lucide-react.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as Navbar, t as Footer } from "./Footer-BupubaOK.mjs";
import { t as useScrollToTop } from "./useScrollToTop-CPj84nwc.mjs";
import { t as BackButton } from "./BackButton-B-aLpGU1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/help-D_yq2Dlu.js
var import_jsx_runtime = require_jsx_runtime();
var HelpCenter = () => {
	useScrollToTop();
	const helpTopics = [
		{
			question: "How do I join a tournament?",
			answer: "Download the VeloRix app, create an account, and browse available tournaments. Select the tournament you want to join and tap 'Join Now' to register."
		},
		{
			question: "How do I receive my rewards?",
			answer: "Rewards are automatically credited to your VeloRix wallet after tournament completion. You can withdraw them to your preferred payment method from the app."
		},
		{
			question: "What happens if I disconnect during a match?",
			answer: "If you disconnect, try to rejoin as quickly as possible. Our system allows a grace period for reconnection. If you cannot rejoin, the match result will be determined based on the game's default rules."
		},
		{
			question: "How do I report a cheater?",
			answer: "You can report suspicious activity through the app by going to the match details and selecting 'Report Player'. Provide as much detail as possible."
		},
		{
			question: "Can I cancel my tournament registration?",
			answer: "Yes, you can cancel your registration before the tournament starts. Any entry fees will be refunded to your wallet."
		}
	];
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
								children: "Help Center"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-12 text-lg",
								children: "Find answers to frequently asked questions about VeloRix Tournaments."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							variants: containerVariants,
							initial: "hidden",
							animate: "visible",
							className: "space-y-4",
							children: helpTopics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								variants: itemVariants,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group glass-card px-6 overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "m-0 text-base font-medium text-inherit",
											children: topic.question
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											className: "h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180",
											"aria-hidden": "true"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "pb-5 text-sm text-muted-foreground",
										children: topic.answer
									})]
								})
							}, topic.question))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							className: "mt-12 p-8 glass-card text-center",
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
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl font-semibold text-foreground mb-3",
									children: "Still need help?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-4",
									children: "Our support team is here to assist you."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:service.veloxyra@gmail.com",
									className: "inline-block text-primary hover:text-primary/80 font-medium transition-colors hover:underline",
									children: "Contact Support"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = HelpCenter;
//#endregion
export { SplitComponent as component };
