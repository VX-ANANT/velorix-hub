import { a as ChevronDown } from "../_libs/lucide-react.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as useScrollToTop } from "./useScrollToTop-DxWZusjn.mjs";
import { n as Navbar, t as Footer } from "./Footer-DPCUva5i.mjs";
import { t as BackButton } from "./BackButton-CrP-1-Bq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/help-zsI9IUU6.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/HelpCenter.tsx";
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
								children: "Help Center"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-muted-foreground mb-12 text-lg",
								children: "Find answers to frequently asked questions about VeloRix Tournaments."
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
							variants: containerVariants,
							initial: "hidden",
							animate: "visible",
							className: "space-y-4",
							children: helpTopics.map((topic) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
								variants: itemVariants,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("details", {
									className: "group glass-card px-6 overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("summary", {
										className: "flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
											className: "m-0 text-base font-medium text-inherit",
											children: topic.question
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 88,
											columnNumber: 21
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
											className: "h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180",
											"aria-hidden": "true"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 89,
											columnNumber: 21
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 87,
										columnNumber: 19
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "pb-5 text-sm text-muted-foreground",
										children: topic.answer
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 91,
										columnNumber: 19
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 86,
									columnNumber: 17
								}, void 0)
							}, topic.question, false, {
								fileName: _jsxFileName,
								lineNumber: 85,
								columnNumber: 15
							}, void 0))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 78,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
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
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-xl font-semibold text-foreground mb-3",
									children: "Still need help?"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 106,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-muted-foreground mb-4",
									children: "Our support team is here to assist you."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 107,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									href: "mailto:service.veloxyra@gmail.com",
									className: "inline-block text-primary hover:text-primary/80 font-medium transition-colors hover:underline",
									children: "Contact Support"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 110,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 99,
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
				lineNumber: 119,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 58,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = HelpCenter;
//#endregion
export { SplitComponent as component };
