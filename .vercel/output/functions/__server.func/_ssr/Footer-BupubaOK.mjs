import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { M as Mail, N as Menu, O as Instagram, P as MoreHorizontal, it as useNavigate$1, k as Link$1, tt as X$1, x as Download } from "./router-compat-DrZhVPAi.mjs";
import { c as AnimatePresence, s as motion } from "../_libs/framer-motion+[...].mjs";
import { t as AnimatedButton } from "./animated-button-Bmck6KXV.mjs";
import { t as velorix_logo_default } from "./velorix-logo-2QSwYlYI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Footer-BupubaOK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.nav, {
		className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/40 border-b border-primary/10 shadow-[0_8px_32px_-12px_hsl(350_85%_55%/0.25)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent border-b border-transparent"}`,
		initial: { y: -100 },
		animate: { y: 0 },
		transition: {
			duration: .5,
			ease: "easeOut"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container mx-auto px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/",
						className: "flex items-center gap-2 group",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
							src: velorix_logo_default,
							alt: "VeloRix",
							width: 120,
							height: 80,
							loading: "eager",
							decoding: "async",
							className: "h-[4.5rem] sm:h-24 w-auto",
							whileHover: { scale: 1.05 },
							transition: { duration: .2 }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden md:flex items-center gap-8",
						children: navLinks.map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
							children: link.isRoute ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: link.href,
								className: "relative text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium group",
								children: [link.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-0 h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: link.href,
								className: "relative text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium group",
								children: [link.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 left-0 h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300" })]
							})
						}, link.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Crew",
							onClick: () => navigate("/crew"),
							className: "grid h-10 w-10 place-items-center rounded-md border border-border/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoreHorizontal, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedButton, {
							variant: "hero",
							size: "default",
							className: "pulse-glow",
							onClick: handleDownload,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Download"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
						type: "button",
						className: "md:hidden text-foreground p-2",
						onClick: () => setIsOpen(!isOpen),
						"aria-label": isOpen ? "Close navigation menu" : "Open navigation menu",
						"aria-expanded": isOpen,
						"aria-controls": "mobile-nav-menu",
						whileTap: { scale: .9 },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							mode: "wait",
							children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X$1, { className: "w-6 h-6" })
							}, "close") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-6 h-6" })
							}, "menu")
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [
						navLinks.map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								x: -20
							},
							animate: {
								opacity: 1,
								x: 0
							},
							transition: { delay: .05 * index },
							children: link.isRoute ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: link.href,
								className: "block text-muted-foreground hover:text-primary transition-all text-sm py-2 hover:translate-x-2 duration-200",
								onClick: () => setIsOpen(false),
								children: link.name
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: link.href,
								className: "block text-muted-foreground hover:text-primary transition-all text-sm py-2 hover:translate-x-2 duration-200",
								onClick: () => setIsOpen(false),
								children: link.name
							})
						}, link.name)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedButton, {
							variant: "hero",
							size: "default",
							className: "w-full pulse-glow",
							onClick: () => {
								handleDownload();
								setIsOpen(false);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), "Download APK"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								navigate("/crew");
								setIsOpen(false);
							},
							className: "flex items-center justify-center gap-2 rounded-md border border-border/40 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoreHorizontal, { className: "h-4 w-4" })
						})
					]
				})
			}) })]
		})
	});
};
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
var GoogleGIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 24 24",
	width: "16",
	height: "16",
	"aria-hidden": "true",
	className: "shrink-0",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#4285F4",
			d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#34A853",
			d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#FBBC05",
			d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#EA4335",
			d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
		})
	]
});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: badgeRef,
			"google-add-preferred-source-btn": "",
			"data-theme": "dark",
			className: hasOfficialBadge ? "min-h-9" : "hidden",
			"aria-hidden": !hasOfficialBadge
		}), !hasOfficialBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: PREFERRED_SOURCE_DEEPLINK,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleGIcon, {}), "Follow VeloRix on Google"]
		})]
	});
};
var XIcon = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	viewBox: "0 0 24 24",
	className: "w-5 h-5 fill-current",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "pt-20 pb-10 border-t border-border bg-background relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container mx-auto px-4 relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "vx-panel mb-14 flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-foreground sm:text-4xl",
							children: "Squad up. Win daily."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Free Fire and BGMI rooms, every single day."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/download",
							className: "inline-flex h-12 items-center rounded-full bg-primary px-7 font-medium text-primary-foreground shadow-glow transition-transform hover:scale-105",
							children: "Get the app"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/",
										className: "block",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: velorix_logo_default,
											alt: "VeloRix",
											width: 120,
											height: 80,
											loading: "lazy",
											decoding: "async",
											className: "h-20 w-auto"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-sm max-w-xs",
										children: "The premier esports tournament platform. Compete, win, and dominate."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreferredSourceButton, {})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-foreground",
									children: "Quick Links"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: legalLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: link.href,
										className: "text-muted-foreground hover:text-primary transition-colors text-sm",
										children: link.name
									}) }, link.name))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-foreground",
									children: "Developers & API"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: developerLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: link.href,
										className: "text-muted-foreground hover:text-primary transition-colors text-sm",
										children: link.name
									}) }, link.href))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-foreground",
									children: "Connect With Us"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-3",
									children: socialLinks.map((social) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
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
										children: social.isCustom ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground group-hover:text-primary transition-colors",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XIcon, {})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(social.icon, { className: "w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" })
									}, social.label))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-8 border-t border-border grid gap-6 md:grid-cols-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Grievance Officer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Anant Singh — VeloRix Tournaments" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:service.veloxyra@gmail.com",
										className: "hover:text-primary transition-colors",
										children: "service.veloxyra@gmail.com"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Acknowledged in 24 hours · resolved within 15 days" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Support & Refunds"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/refunds",
										className: "hover:text-primary transition-colors",
										children: "Refund & Cancellation Policy"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/help",
										className: "hover:text-primary transition-colors",
										children: "Help Center"
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/.well-known/security.txt",
										className: "hover:text-primary transition-colors",
										children: "Report a security issue"
									}) })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground text-sm",
										children: "Fair Play"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Skill-based esports only — no betting or games of chance." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "18+ only. Play where skill contests are permitted." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Registered in India · payouts in INR" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-6 mt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"© ",
								currentYear,
								" VeloRix Tournaments. All rights reserved."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Made with passion for gamers"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "vx-mega mt-10 text-center",
						"aria-hidden": "true",
						children: "VELORIX"
					})
				]
			})
		]
	});
};
//#endregion
export { playSound as a, playExternalLinkSound as i, Navbar as n, playDownloadSound as r, Footer as t };
