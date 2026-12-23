import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { M as Mail, N as Menu, O as Instagram, P as MoreHorizontal, it as useNavigate$1, k as Link$1, tt as X$1, x as Download } from "./router-compat-FvVJgRNK.mjs";
import { c as AnimatePresence, s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as AnimatedButton } from "./animated-button-BbRbPcdU.mjs";
import { t as velorix_logo_default } from "./velorix-logo-2QSwYlYI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-DPCUva5i.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var audioCache = {};
var playSound = (src, volume = .5) => {
	try {
		if (!audioCache[src]) audioCache[src] = new Audio(src);
		const audio = audioCache[src];
		audio.volume = volume;
		audio.currentTime = 0;
		audio.play().catch(() => {});
	} catch {}
};
var playDownloadSound = () => playSound("/sounds/download-click.mp3", .6);
var playExternalLinkSound = () => playSound("/sounds/external-link.mp3", .4);
var _jsxFileName$2 = "/app/applet/src/components/Navbar.tsx";
var navLinks = [
	{
		name: "Home",
		href: "#home",
		isRoute: false
	},
	{
		name: "Features",
		href: "#features",
		isRoute: false
	},
	{
		name: "How It Works",
		href: "#how-it-works",
		isRoute: false
	},
	{
		name: "Blog",
		href: "/blog",
		isRoute: true
	},
	{
		name: "About",
		href: "/about",
		isRoute: true
	},
	{
		name: "FAQ",
		href: "#faq",
		isRoute: false
	}
];
var Navbar = () => {
	const navigate = useNavigate$1();
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [isScrolled, setIsScrolled] = (0, import_react.useState)(false);
	const scrollFrameRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const updateScrollState = () => {
			scrollFrameRef.current = null;
			const nextValue = window.scrollY > 100;
			setIsScrolled((prev) => prev === nextValue ? prev : nextValue);
		};
		const handleScroll = () => {
			if (scrollFrameRef.current !== null) return;
			scrollFrameRef.current = window.requestAnimationFrame(updateScrollState);
		};
		updateScrollState();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			if (scrollFrameRef.current !== null) window.cancelAnimationFrame(scrollFrameRef.current);
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);
	const handleDownload = () => {
		playDownloadSound();
		navigate("/download");
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.nav, {
		className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/40 border-b border-primary/10 shadow-[0_8px_32px_-12px_hsl(350_85%_55%/0.25)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent border-b border-transparent"}`,
		initial: { y: -100 },
		animate: { y: 0 },
		transition: {
			duration: .5,
			ease: "easeOut"
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
						to: "/",
						className: "flex items-center gap-2 group",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.img, {
							src: velorix_logo_default,
							alt: "VeloRix",
							width: 120,
							height: 80,
							loading: "eager",
							decoding: "async",
							className: "h-[4.5rem] sm:h-24 w-auto",
							whileHover: { scale: 1.05 },
							transition: { duration: .2 }
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 66,
							columnNumber: 13
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 65,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "hidden md:flex items-center gap-8",
						children: navLinks.map((link, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							initial: {
								opacity: 0,
								y: -20
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: {
								delay: .1 * index,
								duration: .3
							},
							children: link.isRoute ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
								to: link.href,
								className: "relative text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium group",
								children: [link.name, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-1 left-0 h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 90,
									columnNumber: 21
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 88,
								columnNumber: 19
							}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: link.href,
								className: "relative text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium group",
								children: [link.name, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-1 left-0 h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 95,
									columnNumber: 21
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName$2,
								lineNumber: 93,
								columnNumber: 19
							}, void 0)
						}, link.name, false, {
							fileName: _jsxFileName$2,
							lineNumber: 81,
							columnNumber: 15
						}, void 0))
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 79,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "hidden md:flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							"aria-label": "Crew",
							onClick: () => navigate("/crew"),
							className: "grid h-10 w-10 place-items-center rounded-md border border-border/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MoreHorizontal, { className: "h-5 w-5" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 109,
								columnNumber: 15
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 103,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
							variant: "hero",
							size: "default",
							className: "pulse-glow",
							onClick: handleDownload,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 112,
								columnNumber: 15
							}, void 0), "Download"]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 111,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 102,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.button, {
						type: "button",
						className: "md:hidden text-foreground p-2",
						onClick: () => setIsOpen(!isOpen),
						"aria-label": isOpen ? "Close navigation menu" : "Open navigation menu",
						"aria-expanded": isOpen,
						"aria-controls": "mobile-nav-menu",
						whileTap: { scale: .9 },
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, {
							mode: "wait",
							children: isOpen ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
								initial: {
									rotate: -90,
									opacity: 0
								},
								animate: {
									rotate: 0,
									opacity: 1
								},
								exit: {
									rotate: 90,
									opacity: 0
								},
								transition: { duration: .2 },
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X$1, { className: "w-6 h-6" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 129,
									columnNumber: 19
								}, void 0)
							}, "close", false, {
								fileName: _jsxFileName$2,
								lineNumber: 128,
								columnNumber: 17
							}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
								initial: {
									rotate: 90,
									opacity: 0
								},
								animate: {
									rotate: 0,
									opacity: 1
								},
								exit: {
									rotate: -90,
									opacity: 0
								},
								transition: { duration: .2 },
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, { className: "w-6 h-6" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 133,
									columnNumber: 19
								}, void 0)
							}, "menu", false, {
								fileName: _jsxFileName$2,
								lineNumber: 132,
								columnNumber: 17
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 126,
							columnNumber: 13
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 117,
						columnNumber: 11
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 64,
				columnNumber: 9
			}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (void 0)(motion.div, {
				id: "mobile-nav-menu",
				className: "md:hidden mt-4 pb-4 pt-4 mobile-menu-glass rounded-2xl px-4 -mx-2",
				initial: {
					opacity: 0,
					height: 0,
					y: -10
				},
				animate: {
					opacity: 1,
					height: "auto",
					y: 0
				},
				exit: {
					opacity: 0,
					height: 0,
					y: -10
				},
				transition: {
					duration: .3,
					ease: [
						.25,
						.46,
						.45,
						.94
					]
				},
				children: /* @__PURE__ */ (void 0)("div", {
					className: "flex flex-col gap-4",
					children: [
						navLinks.map((link, index) => /* @__PURE__ */ (void 0)(motion.div, {
							initial: {
								opacity: 0,
								x: -20
							},
							animate: {
								opacity: 1,
								x: 0
							},
							transition: { delay: .05 * index },
							children: link.isRoute ? /* @__PURE__ */ (void 0)(Link$1, {
								to: link.href,
								className: "block text-muted-foreground hover:text-primary transition-all text-sm py-2 hover:translate-x-2 duration-200",
								onClick: () => setIsOpen(false),
								children: link.name
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 159,
								columnNumber: 23
							}, void 0) : /* @__PURE__ */ (void 0)("a", {
								href: link.href,
								className: "block text-muted-foreground hover:text-primary transition-all text-sm py-2 hover:translate-x-2 duration-200",
								onClick: () => setIsOpen(false),
								children: link.name
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 163,
								columnNumber: 23
							}, void 0)
						}, link.name, false, {
							fileName: _jsxFileName$2,
							lineNumber: 152,
							columnNumber: 19
						}, void 0)),
						/* @__PURE__ */ (void 0)(AnimatedButton, {
							variant: "hero",
							size: "default",
							className: "w-full pulse-glow",
							onClick: () => {
								handleDownload();
								setIsOpen(false);
							},
							children: [/* @__PURE__ */ (void 0)(Download, { className: "w-4 h-4" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 170,
								columnNumber: 19
							}, void 0), "Download APK"]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 169,
							columnNumber: 17
						}, void 0),
						/* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => {
								navigate("/crew");
								setIsOpen(false);
							},
							className: "flex items-center justify-center gap-2 rounded-md border border-border/40 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary",
							children: /* @__PURE__ */ (void 0)(MoreHorizontal, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 178,
								columnNumber: 19
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 173,
							columnNumber: 17
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 150,
					columnNumber: 15
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 142,
				columnNumber: 13
			}, void 0) }, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 140,
				columnNumber: 9
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 63,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 53,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$1 = "/app/applet/src/components/PreferredSourceButton.tsx";
/**
* Google "Add to Preferred Sources" button.
*
* The Preferred Sources library (loaded in __root.tsx) scans the DOM for the
* `google-add-preferred-source-btn` attribute and renders a localized badge —
* but only for sites Google already recognizes as a news source. Until then
* (or when the script is blocked), we render our own theme-matching button
* that deeplinks to the Preferred Sources preference page. If Google ever
* injects its official badge, we swap to it automatically.
*/
var PREFERRED_SOURCE_DEEPLINK = "https://www.google.com/preferences/source?q=velorix-esports.tech";
var GoogleGIcon = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	viewBox: "0 0 24 24",
	width: "16",
	height: "16",
	"aria-hidden": "true",
	className: "shrink-0",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#4285F4",
			d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 24,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#34A853",
			d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 28,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#FBBC05",
			d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 32,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#EA4335",
			d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 36,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName$1,
	lineNumber: 17,
	columnNumber: 3
}, void 0);
var PreferredSourceButton = () => {
	const badgeRef = (0, import_react.useRef)(null);
	const [hasOfficialBadge, setHasOfficialBadge] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = badgeRef.current;
		if (!el) return;
		const check = () => {
			if (el.childElementCount > 0) {
				setHasOfficialBadge(true);
				return true;
			}
			return false;
		};
		if (check()) return;
		const t1 = window.setTimeout(check, 1500);
		const t2 = window.setTimeout(check, 4e3);
		return () => {
			window.clearTimeout(t1);
			window.clearTimeout(t2);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: badgeRef,
			"google-add-preferred-source-btn": "",
			"data-theme": "dark",
			className: hasOfficialBadge ? "min-h-9" : "hidden",
			"aria-hidden": !hasOfficialBadge
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 74,
			columnNumber: 7
		}, void 0), !hasOfficialBadge && /* @__PURE__ */ (void 0)("a", {
			href: PREFERRED_SOURCE_DEEPLINK,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary",
			children: [/* @__PURE__ */ (void 0)(GoogleGIcon, {}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 90,
				columnNumber: 11
			}, void 0), "Follow VeloRix on Google"]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 84,
			columnNumber: 9
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 72,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName = "/app/applet/src/components/Footer.tsx";
var XIcon = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	viewBox: "0 0 24 24",
	className: "w-5 h-5 fill-current",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 8,
	columnNumber: 3
}, void 0);
var Footer = () => {
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const legalLinks = [
		{
			name: "About Us",
			href: "/about"
		},
		{
			name: "Help Center",
			href: "/help"
		},
		{
			name: "Contact Us",
			href: "/contact"
		},
		{
			name: "Status",
			href: "/status"
		},
		{
			name: "Changelog",
			href: "/changelog"
		},
		{
			name: "Blog",
			href: "/blog"
		},
		{
			name: "Terms of Service",
			href: "/terms"
		},
		{
			name: "Privacy Policy",
			href: "/privacy"
		},
		{
			name: "Cookie Policy",
			href: "/cookies"
		},
		{
			name: "Refund & Cancellation",
			href: "/refunds"
		}
	];
	const developerLinks = [
		{
			name: "VeloRix Developer Docs",
			href: "/developers"
		},
		{
			name: "VeloRix API (JSON)",
			href: "/api/v1"
		},
		{
			name: "VeloRix OpenAPI Spec",
			href: "/openapi.json"
		},
		{
			name: "VeloRix MCP Server",
			href: "/.well-known/mcp"
		},
		{
			name: "llms.txt",
			href: "/llms.txt"
		}
	];
	const socialLinks = [
		{
			icon: Instagram,
			href: "https://www.instagram.com/velorix_tournaments",
			label: "Follow us on Instagram"
		},
		{
			icon: XIcon,
			href: "https://x.com/Anant__sgh",
			label: "Follow us on X",
			isCustom: true
		},
		{
			icon: Mail,
			href: "mailto:service.veloxyra@gmail.com",
			label: "Email us"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
		className: "pt-20 pb-10 border-t border-border bg-background relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 45,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 46,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "container mx-auto px-4 relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "vx-panel mb-14 flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:text-left",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "font-display text-3xl text-foreground sm:text-4xl",
							children: "Squad up. Win daily."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Free Fire and BGMI rooms, every single day."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 13
						}, void 0)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
							to: "/download",
							className: "inline-flex h-12 items-center rounded-full bg-primary px-7 font-medium text-primary-foreground shadow-glow transition-transform hover:scale-105",
							children: "Get the app"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
										to: "/",
										className: "block",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
											src: velorix_logo_default,
											alt: "VeloRix",
											width: 120,
											height: 80,
											loading: "lazy",
											decoding: "async",
											className: "h-20 w-auto"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 61,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 60,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-muted-foreground text-sm max-w-xs",
										children: "The premier esports tournament platform. Compete, win, and dominate."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 71,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PreferredSourceButton, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 74,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 59,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: "font-semibold text-foreground",
									children: "Quick Links"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 78,
									columnNumber: 13
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "space-y-2",
									children: legalLinks.map((link) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
										to: link.href,
										className: "text-muted-foreground hover:text-primary transition-colors text-sm",
										children: link.name
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 82,
										columnNumber: 19
									}, void 0) }, link.name, false, {
										fileName: _jsxFileName,
										lineNumber: 81,
										columnNumber: 17
									}, void 0))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 79,
									columnNumber: 13
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 77,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: "font-semibold text-foreground",
									children: "Developers & API"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 94,
									columnNumber: 13
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "space-y-2",
									children: developerLinks.map((link) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
										href: link.href,
										className: "text-muted-foreground hover:text-primary transition-colors text-sm",
										children: link.name
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 98,
										columnNumber: 19
									}, void 0) }, link.href, false, {
										fileName: _jsxFileName,
										lineNumber: 97,
										columnNumber: 17
									}, void 0))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 95,
									columnNumber: 13
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 93,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: "font-semibold text-foreground",
									children: "Connect With Us"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 110,
									columnNumber: 13
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center gap-3",
									children: socialLinks.map((social) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.a, {
										href: social.href,
										target: social.href.startsWith("mailto") ? void 0 : "_blank",
										rel: "noopener noreferrer",
										className: "w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-accent transition-all duration-300 group",
										"aria-label": social.label,
										whileHover: {
											scale: 1.1,
											y: -2
										},
										whileTap: { scale: .95 },
										children: social.isCustom ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-muted-foreground group-hover:text-primary transition-colors",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(XIcon, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 125,
												columnNumber: 23
											}, void 0)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 124,
											columnNumber: 21
										}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(social.icon, { className: "w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 128,
											columnNumber: 21
										}, void 0)
									}, social.label, false, {
										fileName: _jsxFileName,
										lineNumber: 113,
										columnNumber: 17
									}, void 0))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 111,
									columnNumber: 13
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 109,
								columnNumber: 11
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "pt-8 border-t border-border grid gap-6 md:grid-cols-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Grievance Officer"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 139,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Anant Singh — VeloRix Tournaments" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 140,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
										href: "mailto:service.veloxyra@gmail.com",
										className: "hover:text-primary transition-colors",
										children: "service.veloxyra@gmail.com"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 142,
										columnNumber: 15
									}, void 0) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 141,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Acknowledged in 24 hours · resolved within 15 days" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 149,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 138,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Support & Refunds"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 152,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
										to: "/refunds",
										className: "hover:text-primary transition-colors",
										children: "Refund & Cancellation Policy"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 154,
										columnNumber: 15
									}, void 0) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 153,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
										to: "/help",
										className: "hover:text-primary transition-colors",
										children: "Help Center"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 159,
										columnNumber: 15
									}, void 0) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 158,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
										href: "/.well-known/security.txt",
										className: "hover:text-primary transition-colors",
										children: "Report a security issue"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 164,
										columnNumber: 15
									}, void 0) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 163,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 151,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Fair Play"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 173,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Skill-based esports only — no betting or games of chance." }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 174,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "18+ only. Play where skill contests are permitted." }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 175,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Registered in India · payouts in INR" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 176,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 172,
								columnNumber: 11
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 137,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "pt-6 mt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"© ",
								currentYear,
								" VeloRix Tournaments. All rights reserved."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 181,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs text-muted-foreground",
							children: "Made with passion for gamers"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 184,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 180,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "vx-mega mt-10 text-center",
						"aria-hidden": "true",
						children: "VELORIX"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 188,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 44,
		columnNumber: 5
	}, void 0);
};
//#endregion
export { playSound as a, playExternalLinkSound as i, Navbar as n, playDownloadSound as r, Footer as t };
