import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as Outlet, b as createRootRouteWithContext, d as Scripts, f as HeadContent, g as createRouter, m as useRouterState, v as lazyRouteComponent, w as useRouter, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { X as Trophy, it as useNavigate$1, k as Link$1, rt as useLocation$1, tt as X$1, v as Cookie$1 } from "./router-compat-FvVJgRNK.mjs";
import { c as AnimatePresence, s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as cn, t as AnimatedButton } from "./animated-button-BbRbPcdU.mjs";
import { a as publicDb, i as normalizeMaintenance, o as withTimeout } from "./adminControl-C-d1isyc.mjs";
import { t as NotFound } from "./NotFound-Dne4lnll.mjs";
import { t as velorix_logo_default } from "./velorix-logo-2QSwYlYI.mjs";
import { a as SITE_LOCALE, c as SITE_OG_IMAGE_ALT, d as buildBreadcrumbJsonLd, f as buildRouteSeoMeta, i as SITE_LANGUAGE, l as SITE_TWITTER, n as ROUTE_KEYWORDS, o as SITE_NAME, p as buildSpeakableWebPageJsonLd, r as SITE_KEYWORDS_META, s as SITE_OG_IMAGE, t as ORGANIZATION_KNOWS_ABOUT, u as SITE_URL } from "./seo-CO_EVBY1.mjs";
import { t as blogPosts } from "./blogPosts-PlTcQeP5.mjs";
import { t as publicRelease } from "./releases-iu9qpLsW.mjs";
import { t as Offline } from "./Offline-CNCumhkQ.mjs";
import { t as useToast } from "./use-toast-BYwSFv4A.mjs";
import { t as faqs } from "./faqs-b_Ndtk1y.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as ToastProvider$1, i as ToastDescription$1, n as ToastAction$1, o as ToastTitle$1, r as ToastClose$1, s as ToastViewport$1, t as Toast$1 } from "../_libs/@radix-ui/react-toast+[...].mjs";
import { t as z } from "../_libs/next-themes.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as TooltipProvider$1, t as TooltipContent$1 } from "../_libs/radix-ui__react-tooltip.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CB1nJKWJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$10 = "/app/applet/src/components/ui/toast.tsx";
var ToastProvider = ToastProvider$1;
var ToastViewport = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastViewport$1, {
	ref,
	className: cn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 14,
	columnNumber: 3
}, void 0));
ToastViewport.displayName = ToastViewport$1.displayName;
var toastVariants = cva("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
	variants: { variant: {
		default: "border bg-background text-foreground",
		destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
	} },
	defaultVariants: { variant: "default" }
});
var Toast = import_react.forwardRef(({ className, variant, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toast$1, {
		ref,
		className: cn(toastVariants({ variant }), className),
		...props
	}, void 0, false, {
		fileName: _jsxFileName$10,
		lineNumber: 44,
		columnNumber: 10
	}, void 0);
});
Toast.displayName = Toast$1.displayName;
var ToastAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastAction$1, {
	ref,
	className: cn("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 52,
	columnNumber: 3
}, void 0));
ToastAction.displayName = ToastAction$1.displayName;
var ToastClose = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastClose$1, {
	ref,
	className: cn("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-hidden focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
	"toast-close": "",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "h-4 w-4" }, void 0, false, {
		fileName: _jsxFileName$10,
		lineNumber: 76,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 67,
	columnNumber: 3
}, void 0));
ToastClose.displayName = ToastClose$1.displayName;
var ToastTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastTitle$1, {
	ref,
	className: cn("text-sm font-semibold", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 85,
	columnNumber: 3
}, void 0));
ToastTitle.displayName = ToastTitle$1.displayName;
var ToastDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastDescription$1, {
	ref,
	className: cn("text-sm opacity-90", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 93,
	columnNumber: 3
}, void 0));
ToastDescription.displayName = ToastDescription$1.displayName;
var _jsxFileName$9 = "/app/applet/src/components/ui/toaster.tsx";
function Toaster$2() {
	const { toasts } = useToast();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastProvider, { children: [toasts.map(function({ id, title, description, action, ...props }) {
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toast, {
			...props,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid gap-1",
					children: [title && /* @__PURE__ */ (void 0)(ToastTitle, { children: title }, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 13,
						columnNumber: 25
					}, this), description && /* @__PURE__ */ (void 0)(ToastDescription, { children: description }, void 0, false, {
						fileName: _jsxFileName$9,
						lineNumber: 14,
						columnNumber: 31
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$9,
					lineNumber: 12,
					columnNumber: 13
				}, this),
				action,
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastClose, {}, void 0, false, {
					fileName: _jsxFileName$9,
					lineNumber: 17,
					columnNumber: 13
				}, this)
			]
		}, id, true, {
			fileName: _jsxFileName$9,
			lineNumber: 11,
			columnNumber: 11
		}, this);
	}), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastViewport, {}, void 0, false, {
		fileName: _jsxFileName$9,
		lineNumber: 21,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$9,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
var _jsxFileName$8 = "/app/applet/src/components/ui/sonner.tsx";
var Toaster$1 = ({ ...props }) => {
	const { theme = "system" } = z();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	}, void 0, false, {
		fileName: _jsxFileName$8,
		lineNumber: 10,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$7 = "/app/applet/src/components/ui/tooltip.tsx";
var TooltipProvider = TooltipProvider$1;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$7,
	lineNumber: 16,
	columnNumber: 3
}, void 0));
TooltipContent.displayName = TooltipContent$1.displayName;
var _jsxFileName$6 = "/app/applet/src/components/LoadingSplash.tsx";
var LoadingSplash = () => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
		className: "fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-background",
		initial: { opacity: 1 },
		animate: { opacity: 1 },
		exit: {
			opacity: 0,
			transition: {
				duration: .45,
				ease: "easeOut"
			}
		},
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-dark-gradient" }, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 13,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-70" }, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 14,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" }, void 0, false, {
				fileName: _jsxFileName$6,
				lineNumber: 15,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
				className: "relative z-10 flex flex-col items-center gap-5 px-6 text-center",
				initial: {
					opacity: 0,
					y: 14
				},
				animate: {
					opacity: 1,
					y: 0,
					transition: {
						duration: .45,
						ease: "easeOut"
					}
				},
				exit: {
					opacity: 0,
					y: -10,
					transition: {
						duration: .3,
						ease: "easeIn"
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "loading-splash-mark",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							src: velorix_logo_default,
							alt: "VeloRix",
							width: 90,
							height: 90,
							className: "loading-splash-logo"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 24,
							columnNumber: 11
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 23,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-gradient text-2xl font-semibold uppercase tracking-[0.26em] sm:text-3xl",
							children: "VeloRix"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 34,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs uppercase tracking-[0.38em] text-muted-foreground",
							children: "Loading the arena"
						}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 37,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$6,
						lineNumber: 33,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "loading-splash-bar",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
							fileName: _jsxFileName$6,
							lineNumber: 43,
							columnNumber: 11
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName$6,
						lineNumber: 42,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName$6,
				lineNumber: 17,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 6,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$5 = "/app/applet/src/components/CookieConsent.tsx";
var STORAGE_KEY = "velorix-cookie-consent";
var CookieConsent = () => {
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return void 0;
		if (window.localStorage.getItem(STORAGE_KEY)) return void 0;
		const t = window.setTimeout(() => setVisible(true), 1500);
		return () => window.clearTimeout(t);
	}, []);
	const handleChoice = (choice) => {
		window.localStorage.setItem(STORAGE_KEY, choice);
		setVisible(false);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: visible && /* @__PURE__ */ (void 0)(motion.div, {
		initial: {
			opacity: 0,
			y: 60
		},
		animate: {
			opacity: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			y: 60
		},
		transition: {
			duration: .4,
			ease: [
				.25,
				.46,
				.45,
				.94
			]
		},
		className: "fixed bottom-4 left-4 right-4 sm:left-6 sm:bottom-6 sm:right-auto sm:max-w-md z-[9999]",
		role: "dialog",
		"aria-label": "Cookie consent",
		children: /* @__PURE__ */ (void 0)("div", {
			className: "liquid-glass relative rounded-2xl border border-border/40 p-5 shadow-2xl",
			children: [/* @__PURE__ */ (void 0)("button", {
				onClick: () => handleChoice("reject"),
				className: "absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors",
				"aria-label": "Dismiss",
				children: /* @__PURE__ */ (void 0)(X$1, { className: "w-4 h-4" }, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 43,
					columnNumber: 15
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 38,
				columnNumber: 13
			}, void 0), /* @__PURE__ */ (void 0)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "shrink-0 w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center",
					children: /* @__PURE__ */ (void 0)(Cookie$1, { className: "w-4 h-4 text-primary" }, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 47,
						columnNumber: 17
					}, void 0)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 46,
					columnNumber: 15
				}, void 0), /* @__PURE__ */ (void 0)("div", {
					className: "flex-1",
					children: [
						/* @__PURE__ */ (void 0)("h3", {
							className: "text-sm font-semibold text-foreground",
							children: "We use cookies"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 50,
							columnNumber: 17
						}, void 0),
						/* @__PURE__ */ (void 0)("p", {
							className: "mt-1 text-xs text-muted-foreground leading-relaxed",
							children: [
								"We use essential cookies to run the site and analytics to improve your experience. As per India's DPDP Act 2023, we ask for your consent. Read our",
								" ",
								/* @__PURE__ */ (void 0)(Link$1, {
									to: "/cookies",
									className: "text-primary hover:underline",
									children: "Cookie Policy"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 53,
									columnNumber: 19
								}, void 0),
								"."
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 51,
							columnNumber: 17
						}, void 0),
						/* @__PURE__ */ (void 0)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (void 0)(AnimatedButton, {
								variant: "hero",
								size: "sm",
								onClick: () => handleChoice("accept"),
								className: "flex-1",
								children: "Accept All"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 56,
								columnNumber: 19
							}, void 0), /* @__PURE__ */ (void 0)(AnimatedButton, {
								variant: "heroOutline",
								size: "sm",
								onClick: () => handleChoice("reject"),
								className: "flex-1",
								children: "Essential Only"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 64,
								columnNumber: 19
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 55,
							columnNumber: 17
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 49,
					columnNumber: 15
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 45,
				columnNumber: 13
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 37,
			columnNumber: 11
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 28,
		columnNumber: 9
	}, void 0) }, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 26,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$4 = "/app/applet/src/components/RouteProgress.tsx";
var RouteProgress = () => {
	const location = useLocation$1();
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setVisible(true);
		setProgress(15);
		const t1 = window.setTimeout(() => setProgress(60), 80);
		const t2 = window.setTimeout(() => setProgress(90), 220);
		const t3 = window.setTimeout(() => setProgress(100), 380);
		const t4 = window.setTimeout(() => setVisible(false), 600);
		const t5 = window.setTimeout(() => setProgress(0), 750);
		return () => {
			[
				t1,
				t2,
				t3,
				t4,
				t5
			].forEach(window.clearTimeout);
		};
	}, [location.pathname]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "fixed top-0 left-0 right-0 z-[100] h-[2px] pointer-events-none",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "h-full bg-gradient-to-r from-primary via-primary to-primary/40 shadow-[0_0_10px_hsl(var(--primary)/0.8)] transition-[width,opacity] ease-out",
			style: {
				width: `${progress}%`,
				opacity: visible ? 1 : 0,
				transitionDuration: visible ? "300ms" : "200ms"
			}
		}, void 0, false, {
			fileName: _jsxFileName$4,
			lineNumber: 28,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 24,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$3 = "/app/applet/src/components/LiveWinnerToast.tsx";
var SAMPLE_EVENTS = [
	{
		player: "Arjun_OP",
		prize: "₹5000",
		game: "Free Fire"
	},
	{
		player: "GhostRider",
		prize: "₹1,200",
		game: "BGMI"
	},
	{
		player: "NoobMaster69",
		prize: "₹250",
		game: "Free Fire"
	},
	{
		player: "Veer_Yodha",
		prize: "₹2,000",
		game: "BGMI"
	},
	{
		player: "ShadowSniper",
		prize: "₹750",
		game: "Free Fire"
	},
	{
		player: "RajaGaming",
		prize: "₹350",
		game: "BGMI"
	},
	{
		player: "PROplayer_IN",
		prize: "₹1,500",
		game: "Free Fire"
	}
];
var LiveWinnerToast = () => {
	const [event, setEvent] = (0, import_react.useState)(null);
	const [index, setIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (window.matchMedia("(max-width: 640px)").matches) return;
		let mounted = true;
		let hideTimer;
		const show = () => {
			if (!mounted) return;
			setEvent(SAMPLE_EVENTS[index % SAMPLE_EVENTS.length]);
			setIndex((i) => i + 1);
			hideTimer = window.setTimeout(() => mounted && setEvent(null), 4500);
		};
		const initial = window.setTimeout(show, 6e3);
		const interval = window.setInterval(show, 14e3);
		return () => {
			mounted = false;
			window.clearTimeout(initial);
			window.clearTimeout(hideTimer);
			window.clearInterval(interval);
		};
	}, [index]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "fixed bottom-6 left-6 z-40 pointer-events-none hidden sm:block",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: event && /* @__PURE__ */ (void 0)(motion.div, {
			initial: {
				opacity: 0,
				x: -40,
				y: 10
			},
			animate: {
				opacity: 1,
				x: 0,
				y: 0
			},
			exit: {
				opacity: 0,
				x: -40
			},
			transition: {
				duration: .4,
				ease: [
					.25,
					.46,
					.45,
					.94
				]
			},
			className: "liquid-glass flex items-center gap-3 rounded-full border border-primary/20 px-4 py-2.5 shadow-xl",
			children: [/* @__PURE__ */ (void 0)("div", {
				className: "relative flex h-8 w-8 items-center justify-center rounded-full bg-primary/15",
				children: [/* @__PURE__ */ (void 0)(Trophy, { className: "h-4 w-4 text-primary" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 63,
					columnNumber: 15
				}, void 0), /* @__PURE__ */ (void 0)("span", { className: "absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-primary animate-pulse" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 64,
					columnNumber: 15
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 62,
				columnNumber: 13
			}, void 0), /* @__PURE__ */ (void 0)("div", {
				className: "text-xs",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "font-semibold text-foreground",
					children: [
						event.player,
						" just won ",
						event.prize
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 67,
					columnNumber: 15
				}, void 0), /* @__PURE__ */ (void 0)("div", {
					className: "text-muted-foreground",
					children: [event.game, " tournament · live"]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 70,
					columnNumber: 15
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 66,
				columnNumber: 13
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 55,
			columnNumber: 11
		}, void 0) }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 53,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 52,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$2 = "/app/applet/src/components/ConnectivityWatcher.tsx";
var MAINTENANCE_POLL_MS = 6e4;
var ConnectivityWatcher = ({ children }) => {
	const [isOnline, setIsOnline] = (0, import_react.useState)(true);
	const navigate = useNavigate$1();
	const location = useLocation$1();
	(0, import_react.useEffect)(() => {
		if (typeof navigator.onLine === "boolean") setIsOnline(navigator.onLine);
		const onOnline = () => setIsOnline(true);
		const onOffline = () => setIsOnline(false);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const applyMaintenance = (enabled) => {
			if (cancelled) return;
			const onMaintenancePage = location.pathname === "/maintenance";
			const isAdminArea = location.pathname === "/crew" || location.pathname === "/vx-control";
			if (enabled && !onMaintenancePage && !isAdminArea) navigate("/maintenance", { replace: true });
			else if (!enabled && onMaintenancePage) navigate("/", { replace: true });
		};
		const check = async () => {
			const { data } = await withTimeout(publicDb.from("site_config").select("value").eq("key", "maintenance").maybeSingle(), "Maintenance check timed out.").catch(() => ({ data: null }));
			applyMaintenance(normalizeMaintenance(data?.value).enabled);
		};
		check();
		const id = window.setInterval(check, MAINTENANCE_POLL_MS);
		const channel = publicDb.channel("vx-maintenance-watch").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "site_config",
			filter: "key=eq.maintenance"
		}, (payload) => {
			applyMaintenance(normalizeMaintenance(payload.new?.value).enabled);
		}).subscribe();
		return () => {
			cancelled = true;
			window.clearInterval(id);
			publicDb.removeChannel(channel);
		};
	}, [location.pathname, navigate]);
	if (!isOnline && location.pathname !== "/offline") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Offline, {}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 69,
		columnNumber: 12
	}, void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children }, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 72,
		columnNumber: 10
	}, void 0);
};
var _jsxFileName$1 = "/app/applet/src/components/reactbits/ClickSpark.tsx";
var ClickSpark = ({ sparkColor = "#fff", sparkSize = 10, sparkRadius = 15, sparkCount = 8, duration = 400, easing = "ease-out", extraScale = 1, children }) => {
	const canvasRef = (0, import_react.useRef)(null);
	const sparksRef = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const resize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		resize();
		window.addEventListener("resize", resize);
		return () => window.removeEventListener("resize", resize);
	}, []);
	const easeFunc = (0, import_react.useCallback)((t) => {
		switch (easing) {
			case "linear": return t;
			case "ease-in": return t * t;
			case "ease-in-out": return t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
			default: return t * (2 - t);
		}
	}, [easing]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let animationId;
		const draw = (timestamp) => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			sparksRef.current = sparksRef.current.filter((spark) => {
				const elapsed = timestamp - spark.startTime;
				if (elapsed >= duration) return false;
				const progress = elapsed / duration;
				const eased = easeFunc(progress);
				const distance = eased * sparkRadius * extraScale;
				const lineLength = sparkSize * (1 - eased);
				const x1 = spark.x + distance * Math.cos(spark.angle);
				const y1 = spark.y + distance * Math.sin(spark.angle);
				const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
				const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);
				ctx.strokeStyle = sparkColor;
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(x1, y1);
				ctx.lineTo(x2, y2);
				ctx.stroke();
				return true;
			});
			animationId = requestAnimationFrame(draw);
		};
		animationId = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(animationId);
	}, [
		sparkColor,
		sparkSize,
		sparkRadius,
		duration,
		easeFunc,
		extraScale
	]);
	(0, import_react.useEffect)(() => {
		const handler = (e) => {
			const now = performance.now();
			const sparks = Array.from({ length: sparkCount }, (_, i) => ({
				x: e.clientX,
				y: e.clientY,
				angle: 2 * Math.PI * i / sparkCount,
				startTime: now
			}));
			sparksRef.current.push(...sparks);
		};
		window.addEventListener("click", handler);
		return () => window.removeEventListener("click", handler);
	}, [sparkCount]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
		ref: canvasRef,
		className: "fixed inset-0 pointer-events-none z-[9999]",
		"aria-hidden": "true"
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 113,
		columnNumber: 7
	}, void 0), children] }, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 112,
		columnNumber: 5
	}, void 0);
};
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var styles_default = "/assets/styles-Df5Qctl2.css";
var _jsxFileName = "/app/applet/src/routes/__root.tsx";
var SPLASH_STORAGE_KEY = "velorix-splash-shown";
var SITE_TITLE = "VeloRix Tournaments — Free Fire India, Free Fire Esports & BGMI Tournament App";
var SITE_DESCRIPTION = "Join VeloRix Tournaments — India's Free Fire, Free Fire India, Free Fire Esports & BGMI tournament app. Play daily custom rooms, Clash Squad & Battle Royale scrims, and win real UPI cash prizes. Free Android APK download.";
var OG_IMAGE = SITE_OG_IMAGE;
var GTM_ID = "GTM-T9XSDVX6";
var GTM_SNIPPET = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;
var SWG_BASIC_SNIPPET = `(self.SWG_BASIC = self.SWG_BASIC || []).push(function(basicSubscriptions){
  basicSubscriptions.init({
    type: "NewsArticle",
    isPartOfType: ["Product"],
    isPartOfProductId: "CAow39XHDA:openaccess",
    clientOptions: { theme: "dark", lang: "en" },
  });
});`;
var mobileApplicationJsonLd = {
	"@context": "https://schema.org",
	"@type": "MobileApplication",
	name: SITE_NAME,
	alternateName: [
		"VeloRix",
		"VeloRix Esports",
		"VeloRix Free Fire Tournament App",
		"VeloRix Free Fire India Tournaments",
		"VeloRix Free Fire Esports App",
		"VeloRix BGMI Tournament App"
	],
	operatingSystem: "Android 7.0+",
	applicationCategory: "GameApplication",
	genre: [
		"Esports",
		"Battle Royale",
		"Action",
		"Competitive Gaming"
	],
	inLanguage: SITE_LANGUAGE,
	countryOfOrigin: {
		"@type": "Country",
		name: "India"
	},
	description: "Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile tournament platform for India. Compete in daily custom room scrims, Clash Squad and Battle Royale matches for skill-based cash prizes paid via UPI.",
	keywords: "Free Fire tournaments, Free Fire India esports, Free Fire MAX, BGMI tournaments, custom room scrims, UPI cash prizes",
	about: [
		{
			"@type": "Thing",
			name: "Free Fire tournaments"
		},
		{
			"@type": "Thing",
			name: "Free Fire India esports"
		},
		{
			"@type": "Thing",
			name: "Free Fire MAX custom room scrims"
		},
		{
			"@type": "Thing",
			name: "BGMI tournaments India"
		}
	],
	featureList: [
		"Daily Free Fire and Free Fire India tournaments",
		"Clash Squad 4v4 and Battle Royale custom room scrims",
		"BGMI and Call of Duty Mobile esports tournaments",
		"Custom room ID and password delivered inside the app",
		"Skill-based cash prizes paid via UPI",
		"Anti-cheat verification for every match result"
	],
	offers: {
		"@type": "Offer",
		price: "0",
		priceCurrency: "INR",
		description: "Free download",
		availability: "https://schema.org/InStock"
	},
	downloadUrl: `${SITE_URL}/download`,
	installUrl: `${SITE_URL}/download`,
	fileSize: "30.16 MB",
	softwareVersion: "V1-0.0-Dev build",
	image: OG_IMAGE,
	screenshot: OG_IMAGE,
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.5",
		ratingCount: "1000"
	},
	author: {
		"@type": "Organization",
		name: "VeloRix",
		url: SITE_URL
	}
};
var organizationJsonLd = {
	"@context": "https://schema.org",
	"@type": "Organization",
	"@id": `${SITE_URL}/#organization`,
	name: SITE_NAME,
	alternateName: [
		"VeloRix",
		"VeloRix Esports",
		"VeloRix Free Fire India",
		"VeloRix Free Fire Esports"
	],
	url: SITE_URL,
	logo: {
		"@type": "ImageObject",
		url: `${SITE_URL}/velorix-favicon.png`,
		width: 512,
		height: 512
	},
	image: OG_IMAGE,
	description: "India-focused mobile esports tournament platform for Free Fire, Free Fire India, Free Fire MAX, BGMI and Call of Duty Mobile. Skill-based Free Fire esports tournaments with real INR cash prizes paid via UPI.",
	email: "service.veloxyra@gmail.com",
	publishingPrinciples: `${SITE_URL}/terms`,
	ethicsPolicy: `${SITE_URL}/privacy`,
	disambiguatingDescription: "Skill-based esports tournament platform operating in India, not gambling or betting. Players must be 18+. Personal data is handled under India's Digital Personal Data Protection (DPDP) Act, 2023.",
	foundingDate: "2026",
	areaServed: {
		"@type": "Country",
		name: "India"
	},
	sameAs: ["https://www.instagram.com/velorix_tournaments", "https://x.com/VeloRix"],
	address: {
		"@type": "PostalAddress",
		addressCountry: "IN"
	},
	knowsAbout: ORGANIZATION_KNOWS_ABOUT,
	contactPoint: [
		{
			"@type": "ContactPoint",
			contactType: "Grievance Officer",
			email: "service.veloxyra@gmail.com",
			areaServed: "IN",
			availableLanguage: ["English", "Hindi"],
			url: `${SITE_URL}/refunds`
		},
		{
			"@type": "ContactPoint",
			contactType: "customer support",
			email: "service.veloxyra@gmail.com",
			url: `${SITE_URL}/contact`,
			areaServed: "IN",
			availableLanguage: ["en", "hi"]
		},
		{
			"@type": "ContactPoint",
			contactType: "technical support",
			email: "service.veloxyra@gmail.com",
			url: `${SITE_URL}/developers`,
			availableLanguage: ["en"]
		}
	]
};
var websiteJsonLd = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"@id": `${SITE_URL}/#website`,
	url: SITE_URL,
	name: SITE_NAME,
	alternateName: [
		"VeloRix",
		"VeloRix Free Fire Tournaments",
		"VeloRix Free Fire India Esports"
	],
	description: SITE_DESCRIPTION,
	inLanguage: SITE_LANGUAGE,
	publisher: { "@id": `${SITE_URL}/#organization` }
};
var pageVariants = {
	initial: {
		opacity: 0,
		y: 20
	},
	enter: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .4,
			ease: "easeOut"
		}
	},
	exit: {
		opacity: 0,
		y: -20,
		transition: {
			duration: .3,
			ease: "easeOut"
		}
	}
};
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("head", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeadContent, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 216,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("noscript", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("iframe", {
				src: `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`,
				height: "0",
				width: "0",
				style: {
					display: "none",
					visibility: "hidden"
				},
				title: "Google Tag Manager"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 220,
				columnNumber: 11
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 9
			}, this),
			children,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scripts, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 229,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 218,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 214,
		columnNumber: 5
	}, this);
}
function RootComponent() {
	const { queryClient } = Route$27.useRouteContext();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [showSplash, setShowSplash] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1") return;
		window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
		setShowSplash(true);
		const timer = window.setTimeout(() => setShowSplash(false), 1700);
		return () => window.clearTimeout(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (!("serviceWorker" in navigator) || true) return;
		navigator.serviceWorker.register("/sw.js").catch(() => {});
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (/bot|crawl|spider|lighthouse|inspection/i.test(navigator.userAgent)) return;
		let done = false;
		const events = [
			"pointerdown",
			"keydown",
			"scroll",
			"touchstart"
		];
		const load = () => {
			if (done) return;
			done = true;
			events.forEach((e) => window.removeEventListener(e, load));
			const inline = document.createElement("script");
			inline.text = SWG_BASIC_SNIPPET;
			document.head.appendChild(inline);
			for (const src of ["https://news.google.com/swg/js/v1/publisher.js", "https://news.google.com/swg/js/v1/swg-basic.js"]) {
				const s = document.createElement("script");
				s.src = src;
				s.async = true;
				document.head.appendChild(s);
			}
		};
		events.forEach((e) => window.addEventListener(e, load, {
			once: true,
			passive: true
		}));
		return () => events.forEach((e) => window.removeEventListener(e, load));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster$2, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 292,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster$1, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RouteProgress, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 294,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ClickSpark, {
				sparkColor: "hsl(350 85% 65%)",
				sparkCount: 10,
				sparkRadius: 18,
				sparkSize: 12,
				duration: 500,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ConnectivityWatcher, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							initial: "initial",
							animate: "enter",
							exit: "exit",
							variants: pageVariants,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 311,
								columnNumber: 17
							}, this)
						}, pathname, false, {
							fileName: _jsxFileName,
							lineNumber: 304,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 303,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CookieConsent, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 314,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LiveWinnerToast, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 315,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 302,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 295,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: showSplash ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoadingSplash, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 318,
				columnNumber: 40
			}, this) : null }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 318,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 291,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 290,
		columnNumber: 5
	}, this);
}
function RootErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
				children: "This page didn't load"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 334,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "max-w-md text-sm text-muted-foreground",
				children: "Something broke on our side. Try again — if it keeps happening, head back to the home page."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 337,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-wrap items-center justify-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					onClick: () => {
						router.invalidate();
						reset();
					},
					className: "rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90",
					children: "Try again"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 342,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: "/",
					className: "rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary",
					children: "Go home"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 352,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 341,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 333,
		columnNumber: 5
	}, this);
}
var Route$27 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			},
			{ title: SITE_TITLE },
			{
				name: "description",
				content: SITE_DESCRIPTION
			},
			{
				name: "keywords",
				content: SITE_KEYWORDS_META
			},
			{
				name: "author",
				content: SITE_NAME
			},
			{
				name: "application-name",
				content: SITE_NAME
			},
			{
				name: "apple-mobile-web-app-title",
				content: SITE_NAME
			},
			{
				name: "language",
				content: SITE_LANGUAGE
			},
			{
				name: "geo.region",
				content: "IN"
			},
			{
				name: "geo.placename",
				content: "India"
			},
			{
				name: "distribution",
				content: "global"
			},
			{
				name: "rating",
				content: "general"
			},
			{
				name: "theme-color",
				content: "#000000"
			},
			{
				name: "robots",
				content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
			},
			{
				name: "googlebot",
				content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
			},
			{
				name: "google-adsense-account",
				content: "ca-pub-3064459777007630"
			},
			{
				name: "google-site-verification",
				content: "WWfNXAaKIjBPh61UtDgFYzshFicSoPwLWAV4H-IKKpM"
			},
			{
				name: "trustpilot-one-time-domain-verification-id",
				content: "ff962865-ca0f-4d17-81be-c6b338f05ed3"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: SITE_NAME
			},
			{
				property: "og:locale",
				content: SITE_LOCALE
			},
			{
				property: "og:url",
				content: SITE_URL
			},
			{
				property: "og:title",
				content: SITE_TITLE
			},
			{
				property: "og:description",
				content: SITE_DESCRIPTION
			},
			{
				property: "og:image",
				content: OG_IMAGE
			},
			{
				property: "og:image:alt",
				content: SITE_OG_IMAGE_ALT
			},
			{
				property: "og:image:width",
				content: "1200"
			},
			{
				property: "og:image:height",
				content: "630"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: SITE_TWITTER
			},
			{
				name: "twitter:creator",
				content: SITE_TWITTER
			},
			{
				name: "twitter:title",
				content: SITE_TITLE
			},
			{
				name: "twitter:description",
				content: SITE_DESCRIPTION
			},
			{
				name: "twitter:image",
				content: OG_IMAGE
			},
			{
				name: "twitter:image:alt",
				content: SITE_OG_IMAGE_ALT
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				type: "image/png",
				href: "/velorix-favicon.png"
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "alternate",
				hrefLang: "en-IN",
				href: `${SITE_URL}/`
			},
			{
				rel: "alternate",
				hrefLang: "en",
				href: `${SITE_URL}/`
			},
			{
				rel: "alternate",
				hrefLang: "x-default",
				href: `${SITE_URL}/`
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap"
			},
			{
				rel: "alternate",
				type: "text/plain",
				href: "/llms.txt",
				title: "llms.txt (AI content index)"
			},
			{
				rel: "alternate",
				type: "text/plain",
				href: "/llms-full.txt",
				title: "llms-full.txt (full text for AI)"
			},
			{
				rel: "alternate",
				type: "text/markdown",
				href: "/md/index.md",
				title: "Markdown version of this page"
			}
		],
		scripts: [
			{ children: GTM_SNIPPET },
			{
				src: "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js",
				async: true
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(mobileApplicationJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(organizationJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(websiteJsonLd)
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFound,
	errorComponent: RootErrorComponent
});
var TEMPLATES = [
	{
		slug: "free-fire-solo-scrims",
		name: "VeloRix Free Fire India Solo Scrims",
		game: "Garena Free Fire",
		keywords: "Free Fire tournament, Free Fire India tournament, Free Fire solo scrims, Free Fire custom room, FF esports India",
		description: "Daily Free Fire and Free Fire India solo scrims on VeloRix. 48 players, custom room ID and password inside the app, anti-cheat checks and UPI payouts for top finishers.",
		prize: "1500",
		entry: "0",
		hourIST: 20,
		capacity: 48
	},
	{
		slug: "free-fire-squad-battle-royale",
		name: "VeloRix Free Fire India BR Squad Tournament",
		game: "Garena Free Fire MAX",
		keywords: "Free Fire India esports, Free Fire BR squad tournament, Free Fire MAX tournament, Free Fire daily scrims India",
		description: "Daily Free Fire Battle Royale squad esports tournament in India. 12 squads compete in Bermuda custom rooms with verified scoring and skill-based INR prizes paid via UPI.",
		prize: "2500",
		entry: "20",
		hourIST: 19,
		capacity: 48
	},
	{
		slug: "bgmi-squad-clash",
		name: "VeloRix BGMI Squad Clash",
		game: "BGMI",
		keywords: "BGMI tournament, BGMI India esports, BGMI squad custom room, BGMI daily scrims",
		description: "Daily BGMI squad tournament on VeloRix. 25 squads, Erangel classic, custom room ID and password shared before start.",
		prize: "3000",
		entry: "20",
		hourIST: 21,
		capacity: 100
	},
	{
		slug: "clash-squad-showdown",
		name: "VeloRix Free Fire Clash Squad 4v4 Showdown",
		game: "Garena Free Fire",
		keywords: "Free Fire Clash Squad tournament, FF CS 4v4 India, Free Fire esports tournament, Free Fire custom room",
		description: "Free Fire Clash Squad 4v4 knockout esports bracket on VeloRix India with best-of-7 rounds, manual anti-cheat review and same-day UPI prize credit.",
		prize: "2000",
		entry: "10",
		hourIST: 22,
		capacity: 48
	}
];
/** IST is UTC+5:30 — build an ISO timestamp with an explicit +05:30 offset. */
function istIso(daysAhead, hourIST) {
	const now = /* @__PURE__ */ new Date();
	const utcMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysAhead);
	const date = new Date(utcMidnight);
	return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}T${String(hourIST).padStart(2, "0")}:00:00+05:30`;
}
/**
* Event structured data for the recurring daily tournaments.
* Dates are generated per request so the schema never goes stale.
*/
function buildTournamentEventsJsonLd() {
	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Upcoming VeloRix Free Fire, Free Fire India & BGMI esports tournaments",
		itemListElement: TEMPLATES.map((template, index) => ({
			"@type": "ListItem",
			position: index + 1,
			item: {
				"@type": "SportsEvent",
				"@id": `${SITE_URL}/#event-${template.slug}`,
				name: template.name,
				description: template.description,
				keywords: template.keywords,
				startDate: istIso(1, template.hourIST),
				endDate: istIso(1, template.hourIST + 2),
				eventStatus: "https://schema.org/EventScheduled",
				eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
				isAccessibleForFree: template.entry === "0",
				inLanguage: SITE_LANGUAGE,
				sport: template.game,
				url: `${SITE_URL}/download`,
				image: SITE_OG_IMAGE,
				location: {
					"@type": "VirtualLocation",
					name: `${template.game} custom room (VeloRix app)`,
					url: `${SITE_URL}/download`
				},
				organizer: { "@id": `${SITE_URL}/#organization` },
				offers: {
					"@type": "Offer",
					name: template.entry === "0" ? "Free entry" : "Tournament entry",
					price: template.entry,
					priceCurrency: "INR",
					availability: "https://schema.org/InStock",
					url: `${SITE_URL}/download`,
					validFrom: istIso(0, 0)
				},
				award: `₹${template.prize} prize pool`,
				maximumAttendeeCapacity: template.capacity
			}
		}))
	};
}
var $$splitComponentImporter$26 = () => import("./routes-BAJRiWws.mjs");
var faqJsonLd = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	inLanguage: SITE_LANGUAGE,
	about: [
		"Free Fire tournaments",
		"Free Fire India tournaments",
		"Free Fire esports",
		"Free Fire India esports",
		"BGMI tournaments"
	],
	mainEntity: faqs.map((f) => ({
		"@type": "Question",
		name: f.question,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.answer
		}
	}))
};
var TITLE$11 = "Free Fire & Free Fire India Tournaments, Esports & Daily Scrims | VeloRix";
var DESCRIPTION$11 = "Play daily Free Fire, Free Fire India, Free Fire MAX & BGMI tournaments and esports scrims. Get custom room ID and password inside the app and win skill-based cash prizes paid to UPI. Free Android APK.";
var webPageJsonLd = buildSpeakableWebPageJsonLd({
	name: TITLE$11,
	description: DESCRIPTION$11,
	path: "/",
	keywords: "Free Fire tournaments, Free Fire India esports, Free Fire MAX, BGMI tournaments, custom room scrims, UPI cash prizes",
	cssSelector: [
		"h1",
		"h2",
		"main p"
	]
});
var Route$26 = createFileRoute("/")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$11,
			description: DESCRIPTION$11,
			path: "/",
			keywords: ROUTE_KEYWORDS.home
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/`
		}],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(faqJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(webPageJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(buildTournamentEventsJsonLd())
			}
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./about-DxL9boqI.mjs");
var TITLE$10 = "About VeloRix Tournaments — Free Fire India & Mobile Esports Platform";
var DESCRIPTION$10 = "VeloRix Tournaments is an India-based skill-based esports platform for Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile. Learn who runs it and how fair play works.";
var aboutPageJsonLd = {
	"@context": "https://schema.org",
	"@type": "AboutPage",
	name: TITLE$10,
	description: DESCRIPTION$10,
	url: `${SITE_URL}/about`,
	inLanguage: SITE_LANGUAGE,
	isPartOf: { "@id": `${SITE_URL}/#website` },
	mainEntity: { "@id": `${SITE_URL}/#organization` }
};
var breadcrumbJsonLd$2 = buildBreadcrumbJsonLd([{
	name: "Home",
	path: "/"
}, {
	name: "About",
	path: "/about"
}]);
var Route$25 = createFileRoute("/about")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$10,
			description: DESCRIPTION$10,
			path: "/about",
			keywords: ROUTE_KEYWORDS.about
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/about`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(aboutPageJsonLd)
		}, {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbJsonLd$2)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./changelog-DMmuoi-L.mjs");
var TITLE$9 = "Changelog & APK Releases | VeloRix Tournaments";
var DESCRIPTION$9 = "Release notes, updates, fixes and new Free Fire & BGMI esports features shipped to the VeloRix Tournaments Android app and website.";
var Route$24 = createFileRoute("/changelog")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$9,
			description: DESCRIPTION$9,
			path: "/changelog",
			keywords: ROUTE_KEYWORDS.changelog
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/changelog`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Changelog",
				path: "/changelog"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./contact-C6Zv95I0.mjs");
var TITLE$8 = "Contact VeloRix Tournaments — Support & Esports Partnerships";
var DESCRIPTION$8 = "Reach VeloRix Tournaments for Free Fire and BGMI tournament support, UPI payout help, esports partnerships, community tournaments and press inquiries in India.";
var contactPageJsonLd = {
	"@context": "https://schema.org",
	"@type": "ContactPage",
	name: TITLE$8,
	description: DESCRIPTION$8,
	url: `${SITE_URL}/contact`,
	inLanguage: SITE_LANGUAGE,
	isPartOf: { "@id": `${SITE_URL}/#website` },
	mainEntity: { "@id": `${SITE_URL}/#organization` }
};
var Route$23 = createFileRoute("/contact")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$8,
			description: DESCRIPTION$8,
			path: "/contact",
			keywords: ROUTE_KEYWORDS.contact
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/contact`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(contactPageJsonLd)
		}, {
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Contact",
				path: "/contact"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./cookies-BPcBG5hf.mjs");
var TITLE$7 = "Cookie Policy | VeloRix Tournaments";
var DESCRIPTION$7 = "Which cookies VeloRix Tournaments uses, what they do and how to control them on our Free Fire & BGMI esports tournament website.";
var Route$22 = createFileRoute("/cookies")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$7,
			description: DESCRIPTION$7,
			path: "/cookies",
			keywords: ROUTE_KEYWORDS.legal
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/cookies`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Cookie Policy",
				path: "/cookies"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./crew-Bp2wfaZZ.mjs");
var Route$21 = createFileRoute("/crew")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "Crew Access | VeloRix Tournaments" },
			{
				name: "description",
				content: "Restricted crew sign-in for the VeloRix Tournaments operations team."
			},
			{
				property: "og:title",
				content: "Crew Access | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "Restricted crew sign-in for the VeloRix Tournaments operations team."
			},
			{
				name: "twitter:title",
				content: "Crew Access | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "Restricted crew sign-in for the VeloRix Tournaments operations team."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/crew"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./download-DZOixsc0.mjs");
var TITLE$6 = "Download Free Fire & BGMI Tournament App APK (Free) | VeloRix India";
var DESCRIPTION$6 = "Download the free VeloRix Tournaments Android APK (30.16 MB) to join daily Free Fire, Free Fire India, Free Fire Esports & BGMI custom room tournaments with UPI cash prizes.";
var softwareJsonLd = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "VeloRix Tournaments",
	applicationCategory: "GameApplication",
	operatingSystem: "Android 7.0+",
	softwareVersion: publicRelease.version,
	fileSize: publicRelease.sizeLabel,
	downloadUrl: `${SITE_URL}/download`,
	image: SITE_OG_IMAGE,
	inLanguage: SITE_LANGUAGE,
	keywords: ROUTE_KEYWORDS.download,
	offers: {
		"@type": "Offer",
		price: "0",
		priceCurrency: "INR",
		availability: "https://schema.org/InStock"
	},
	publisher: { "@id": `${SITE_URL}/#organization` }
};
var howToJsonLd = {
	"@context": "https://schema.org",
	"@type": "HowTo",
	name: "How to download and join Free Fire tournaments on VeloRix",
	description: "Install the official VeloRix Tournaments Android APK and register for daily Free Fire, Free Fire India and BGMI esports matches.",
	inLanguage: SITE_LANGUAGE,
	totalTime: "PT3M",
	step: [
		{
			"@type": "HowToStep",
			position: 1,
			name: "Download the VeloRix APK",
			text: "Open velorix-esports.tech/download on your Android phone and tap the official download button to get the 30.16 MB APK.",
			url: `${SITE_URL}/download`
		},
		{
			"@type": "HowToStep",
			position: 2,
			name: "Allow installation on Android",
			text: "When prompted by Android, allow installation from your browser for this single install and complete setup."
		},
		{
			"@type": "HowToStep",
			position: 3,
			name: "Create your esports profile",
			text: "Open the VeloRix app and enter your in-game name and Free Fire or BGMI UID."
		},
		{
			"@type": "HowToStep",
			position: 4,
			name: "Join a Free Fire or BGMI tournament",
			text: "Pick a daily custom room, Clash Squad or Battle Royale scrim, register, and receive the room ID and password inside the app before start time."
		}
	]
};
var breadcrumbJsonLd$1 = buildBreadcrumbJsonLd([{
	name: "Home",
	path: "/"
}, {
	name: "Download APK",
	path: "/download"
}]);
var Route$20 = createFileRoute("/download")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$6,
			description: DESCRIPTION$6,
			path: "/download",
			keywords: ROUTE_KEYWORDS.download
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/download`
		}],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(softwareJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(howToJsonLd)
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(breadcrumbJsonLd$1)
			}
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./help-zsI9IUU6.mjs");
var TITLE$5 = "Help Center — Free Fire & BGMI Tournaments | VeloRix";
var DESCRIPTION$5 = "Answers on joining Free Fire, Free Fire India and BGMI tournaments, custom room ID and password delivery, UPI payouts, anti-cheat rules, bans and Android APK installs.";
var Route$19 = createFileRoute("/help")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$5,
			description: DESCRIPTION$5,
			path: "/help",
			keywords: ROUTE_KEYWORDS.help
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/help`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildSpeakableWebPageJsonLd({
				name: TITLE$5,
				description: DESCRIPTION$5,
				path: "/help",
				keywords: ROUTE_KEYWORDS.help
			}))
		}, {
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Help Center",
				path: "/help"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./maintenance-BRDfhY1z.mjs");
var Route$18 = createFileRoute("/maintenance")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "Scheduled Maintenance | VeloRix Tournaments" },
			{
				name: "description",
				content: "VeloRix Tournaments is briefly down for scheduled maintenance."
			},
			{
				property: "og:title",
				content: "Scheduled Maintenance | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "VeloRix Tournaments is briefly down for scheduled maintenance."
			},
			{
				name: "twitter:title",
				content: "Scheduled Maintenance | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "VeloRix Tournaments is briefly down for scheduled maintenance."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/maintenance"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./offline-BhU2VKMe.mjs");
var Route$17 = createFileRoute("/offline")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "You're Offline | VeloRix Tournaments" },
			{
				name: "description",
				content: "No internet connection detected. Reconnect to continue."
			},
			{
				property: "og:title",
				content: "You're Offline | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "No internet connection detected. Reconnect to continue."
			},
			{
				name: "twitter:title",
				content: "You're Offline | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "No internet connection detected. Reconnect to continue."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/offline"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./privacy-DtSLx1rG.mjs");
var TITLE$4 = "Privacy Policy | VeloRix Tournaments";
var DESCRIPTION$4 = "How VeloRix Tournaments collects, uses and protects player data under India's DPDP Act 2023 across the Free Fire & BGMI tournament app and website.";
var Route$16 = createFileRoute("/privacy")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$4,
			description: DESCRIPTION$4,
			path: "/privacy",
			keywords: ROUTE_KEYWORDS.legal
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/privacy`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Privacy Policy",
				path: "/privacy"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./refunds-GKmplwUT.mjs");
var TITLE$3 = "Refund & Cancellation Policy | VeloRix Tournaments";
var DESCRIPTION$3 = "VeloRix Tournaments refund and cancellation rules for Free Fire & BGMI entry fees, cancelled matches and UPI wallet payouts, plus Grievance Officer contact details for India.";
var Route$15 = createFileRoute("/refunds")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$3,
			description: DESCRIPTION$3,
			path: "/refunds",
			keywords: ROUTE_KEYWORDS.legal
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/refunds`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Refund Policy",
				path: "/refunds"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./status-B1ucxu6r.mjs");
var TITLE$2 = "Service Status | VeloRix Tournaments";
var DESCRIPTION$2 = "Live health status of the VeloRix Free Fire & BGMI tournaments website, API, database and Android APK download service.";
var Route$14 = createFileRoute("/status")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$2,
			description: DESCRIPTION$2,
			path: "/status",
			keywords: ROUTE_KEYWORDS.status
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/status`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Status",
				path: "/status"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./terms-CrxqJ_Ig.mjs");
var TITLE$1 = "Terms of Service | VeloRix Tournaments";
var DESCRIPTION$1 = "The rules for using VeloRix Tournaments, Free Fire & BGMI tournament participation, fair play, UPI payouts and account conduct in India.";
var Route$13 = createFileRoute("/terms")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE$1,
			description: DESCRIPTION$1,
			path: "/terms",
			keywords: ROUTE_KEYWORDS.legal
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/terms`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(buildBreadcrumbJsonLd([{
				name: "Home",
				path: "/"
			}, {
				name: "Terms of Service",
				path: "/terms"
			}]))
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./vx-control-BmLpfVXd.mjs");
var Route$12 = createFileRoute("/vx-control")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "Control Room | VeloRix Tournaments" },
			{
				name: "description",
				content: "Internal VeloRix Tournaments control room."
			},
			{
				property: "og:title",
				content: "Control Room | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "Internal VeloRix Tournaments control room."
			},
			{
				name: "twitter:title",
				content: "Control Room | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "Internal VeloRix Tournaments control room."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/vx-control"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./blog-BYv_WA0Q.mjs");
var TITLE = "Free Fire & BGMI Esports Blog — Tournament Guides & Tips | VeloRix";
var DESCRIPTION = "Guides on Free Fire sensitivity, Free Fire India esports, Clash Squad strategy, BGMI rotations, tournament formats, anti-cheat and building a competitive squad from the VeloRix esports desk.";
var blogJsonLd = {
	"@context": "https://schema.org",
	"@type": "Blog",
	name: "VeloRix Esports Blog",
	description: DESCRIPTION,
	url: `${SITE_URL}/blog`,
	inLanguage: SITE_LANGUAGE,
	publisher: { "@id": `${SITE_URL}/#organization` },
	blogPost: blogPosts.map((p) => ({
		"@type": "BlogPosting",
		headline: p.title,
		description: p.excerpt,
		datePublished: p.isoDate,
		url: `${SITE_URL}/blog/${p.slug}`
	}))
};
var breadcrumbJsonLd = buildBreadcrumbJsonLd([{
	name: "Home",
	path: "/"
}, {
	name: "Blog",
	path: "/blog"
}]);
var Route$11 = createFileRoute("/blog/")({
	head: () => ({
		meta: buildRouteSeoMeta({
			title: TITLE,
			description: DESCRIPTION,
			path: "/blog",
			keywords: ROUTE_KEYWORDS.blog
		}),
		links: [{
			rel: "canonical",
			href: `${SITE_URL}/blog`
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(blogJsonLd)
		}, {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbJsonLd)
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("../_slug-BJ8U9ihp.mjs");
var Route$10 = createFileRoute("/blog/$slug")({
	head: ({ params }) => {
		const post = blogPosts.find((p) => p.slug === params.slug);
		const path = `/blog/${params.slug}`;
		const url = `${SITE_URL}${path}`;
		if (!post) return { meta: [{ title: "Article not found | VeloRix Blog" }, {
			name: "robots",
			content: "noindex, follow"
		}] };
		const title = `${post.title} | VeloRix Blog`;
		const keywords = [
			post.tag.toLowerCase(),
			"Free Fire",
			"Free Fire tournaments",
			"Free Fire India",
			"Free Fire esports",
			"Free Fire India esports",
			ROUTE_KEYWORDS.blog
		].join(", ");
		const articleJsonLd = {
			"@context": "https://schema.org",
			"@type": "Article",
			"@id": `${url}#article`,
			headline: post.title,
			description: post.excerpt,
			articleSection: post.tag,
			datePublished: post.isoDate,
			dateModified: post.isoDate,
			inLanguage: SITE_LANGUAGE,
			keywords,
			image: SITE_OG_IMAGE,
			mainEntityOfPage: url,
			author: {
				"@type": "Organization",
				name: post.author,
				url: `${SITE_URL}/about`
			},
			publisher: { "@id": `${SITE_URL}/#organization` },
			speakable: {
				"@type": "SpeakableSpecification",
				cssSelector: ["h1", "article p"]
			}
		};
		const breadcrumbJsonLd = buildBreadcrumbJsonLd([
			{
				name: "Home",
				path: "/"
			},
			{
				name: "Blog",
				path: "/blog"
			},
			{ name: post.title }
		]);
		return {
			meta: [
				...buildRouteSeoMeta({
					title,
					description: post.excerpt,
					path,
					keywords,
					type: "article"
				}),
				{
					property: "article:published_time",
					content: post.isoDate
				},
				{
					property: "article:section",
					content: post.tag
				}
			],
			links: [{
				rel: "canonical",
				href: url
			}],
			scripts: [{
				type: "application/ld+json",
				children: JSON.stringify(articleJsonLd)
			}, {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumbJsonLd)
			}]
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./400-BYcFYs63.mjs");
var Route$9 = createFileRoute("/error/400")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "400 Bad Request | VeloRix Tournaments" },
			{
				name: "description",
				content: "The request could not be understood by the server."
			},
			{
				property: "og:title",
				content: "400 Bad Request | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "The request could not be understood by the server."
			},
			{
				name: "twitter:title",
				content: "400 Bad Request | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "The request could not be understood by the server."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/400"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./401-CQPavnZg.mjs");
var Route$8 = createFileRoute("/error/401")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "401 Unauthorized | VeloRix Tournaments" },
			{
				name: "description",
				content: "Authentication is required to view this resource."
			},
			{
				property: "og:title",
				content: "401 Unauthorized | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "Authentication is required to view this resource."
			},
			{
				name: "twitter:title",
				content: "401 Unauthorized | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "Authentication is required to view this resource."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/401"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./403-C9huuMy7.mjs");
var Route$7 = createFileRoute("/error/403")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "403 Forbidden | VeloRix Tournaments" },
			{
				name: "description",
				content: "You do not have clearance to access this resource."
			},
			{
				property: "og:title",
				content: "403 Forbidden | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "You do not have clearance to access this resource."
			},
			{
				name: "twitter:title",
				content: "403 Forbidden | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "You do not have clearance to access this resource."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/403"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./408-BKUZi8Qn.mjs");
var Route$6 = createFileRoute("/error/408")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "408 Request Timeout | VeloRix Tournaments" },
			{
				name: "description",
				content: "The request took too long and timed out."
			},
			{
				property: "og:title",
				content: "408 Request Timeout | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "The request took too long and timed out."
			},
			{
				name: "twitter:title",
				content: "408 Request Timeout | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "The request took too long and timed out."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/408"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./429-Dcb5AAeh.mjs");
var Route$5 = createFileRoute("/error/429")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "429 Too Many Requests | VeloRix Tournaments" },
			{
				name: "description",
				content: "You have sent too many requests. Slow down and try again."
			},
			{
				property: "og:title",
				content: "429 Too Many Requests | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "You have sent too many requests. Slow down and try again."
			},
			{
				name: "twitter:title",
				content: "429 Too Many Requests | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "You have sent too many requests. Slow down and try again."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/429"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./500-vO0jx8oq.mjs");
var Route$4 = createFileRoute("/error/500")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "500 Internal Server Error | VeloRix Tournaments" },
			{
				name: "description",
				content: "Something broke on our side. The team has been alerted."
			},
			{
				property: "og:title",
				content: "500 Internal Server Error | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "Something broke on our side. The team has been alerted."
			},
			{
				name: "twitter:title",
				content: "500 Internal Server Error | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "Something broke on our side. The team has been alerted."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/500"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./502-BvyZz-TY.mjs");
var Route$3 = createFileRoute("/error/502")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "502 Bad Gateway | VeloRix Tournaments" },
			{
				name: "description",
				content: "An upstream service returned an invalid response."
			},
			{
				property: "og:title",
				content: "502 Bad Gateway | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "An upstream service returned an invalid response."
			},
			{
				name: "twitter:title",
				content: "502 Bad Gateway | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "An upstream service returned an invalid response."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/502"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./503-Cot92rR0.mjs");
var Route$2 = createFileRoute("/error/503")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "503 Service Unavailable | VeloRix Tournaments" },
			{
				name: "description",
				content: "The service is temporarily unavailable."
			},
			{
				property: "og:title",
				content: "503 Service Unavailable | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "The service is temporarily unavailable."
			},
			{
				name: "twitter:title",
				content: "503 Service Unavailable | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "The service is temporarily unavailable."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/503"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./504-Hys_zAro.mjs");
var Route$1 = createFileRoute("/error/504")({
	head: () => ({
		meta: [
			{
				name: "robots",
				content: "noindex, follow"
			},
			{ title: "504 Gateway Timeout | VeloRix Tournaments" },
			{
				name: "description",
				content: "An upstream service took too long to respond."
			},
			{
				property: "og:title",
				content: "504 Gateway Timeout | VeloRix Tournaments"
			},
			{
				property: "og:description",
				content: "An upstream service took too long to respond."
			},
			{
				name: "twitter:title",
				content: "504 Gateway Timeout | VeloRix Tournaments"
			},
			{
				name: "twitter:description",
				content: "An upstream service took too long to respond."
			}
		],
		links: [{
			rel: "canonical",
			href: "https://velorix-esports.tech/error/504"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_slug-5q0_idVU.mjs");
var Route = createFileRoute("/p/$slug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var IndexRoute = Route$26.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$27
});
var AboutRoute = Route$25.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$27
});
var ChangelogRoute = Route$24.update({
	id: "/changelog",
	path: "/changelog",
	getParentRoute: () => Route$27
});
var ContactRoute = Route$23.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$27
});
var CookiesRoute = Route$22.update({
	id: "/cookies",
	path: "/cookies",
	getParentRoute: () => Route$27
});
var CrewRoute = Route$21.update({
	id: "/crew",
	path: "/crew",
	getParentRoute: () => Route$27
});
var DownloadRoute = Route$20.update({
	id: "/download",
	path: "/download",
	getParentRoute: () => Route$27
});
var HelpRoute = Route$19.update({
	id: "/help",
	path: "/help",
	getParentRoute: () => Route$27
});
var MaintenanceRoute = Route$18.update({
	id: "/maintenance",
	path: "/maintenance",
	getParentRoute: () => Route$27
});
var OfflineRoute = Route$17.update({
	id: "/offline",
	path: "/offline",
	getParentRoute: () => Route$27
});
var PrivacyRoute = Route$16.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$27
});
var RefundsRoute = Route$15.update({
	id: "/refunds",
	path: "/refunds",
	getParentRoute: () => Route$27
});
var StatusRoute = Route$14.update({
	id: "/status",
	path: "/status",
	getParentRoute: () => Route$27
});
var TermsRoute = Route$13.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => Route$27
});
var VxControlRoute = Route$12.update({
	id: "/vx-control",
	path: "/vx-control",
	getParentRoute: () => Route$27
});
var BlogIndexRoute = Route$11.update({
	id: "/blog/",
	path: "/blog/",
	getParentRoute: () => Route$27
});
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ChangelogRoute,
	ContactRoute,
	CookiesRoute,
	CrewRoute,
	DownloadRoute,
	HelpRoute,
	MaintenanceRoute,
	OfflineRoute,
	PrivacyRoute,
	RefundsRoute,
	StatusRoute,
	TermsRoute,
	VxControlRoute,
	BlogSlugRoute: Route$10.update({
		id: "/blog/$slug",
		path: "/blog/$slug",
		getParentRoute: () => Route$27
	}),
	Error400Route: Route$9.update({
		id: "/error/400",
		path: "/error/400",
		getParentRoute: () => Route$27
	}),
	Error401Route: Route$8.update({
		id: "/error/401",
		path: "/error/401",
		getParentRoute: () => Route$27
	}),
	Error403Route: Route$7.update({
		id: "/error/403",
		path: "/error/403",
		getParentRoute: () => Route$27
	}),
	Error408Route: Route$6.update({
		id: "/error/408",
		path: "/error/408",
		getParentRoute: () => Route$27
	}),
	Error429Route: Route$5.update({
		id: "/error/429",
		path: "/error/429",
		getParentRoute: () => Route$27
	}),
	Error500Route: Route$4.update({
		id: "/error/500",
		path: "/error/500",
		getParentRoute: () => Route$27
	}),
	Error502Route: Route$3.update({
		id: "/error/502",
		path: "/error/502",
		getParentRoute: () => Route$27
	}),
	Error503Route: Route$2.update({
		id: "/error/503",
		path: "/error/503",
		getParentRoute: () => Route$27
	}),
	Error504Route: Route$1.update({
		id: "/error/504",
		path: "/error/504",
		getParentRoute: () => Route$27
	}),
	PSlugRoute: Route.update({
		id: "/p/$slug",
		path: "/p/$slug",
		getParentRoute: () => Route$27
	}),
	BlogIndexRoute
};
var routeTree = Route$27._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
