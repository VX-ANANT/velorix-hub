import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Q as Users, V as Shield, X as Trophy, k as Link$1, nt as Zap, r as ArrowLeft } from "./router-compat-DrZhVPAi.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as Navbar, t as Footer } from "./Footer-BupubaOK.mjs";
import { n as ROUTE_KEYWORDS, t as ORGANIZATION_KNOWS_ABOUT, u as SITE_URL } from "./seo-CO_EVBY1.mjs";
import { t as useScrollToTop } from "./useScrollToTop-CPj84nwc.mjs";
import { t as useSeo } from "./useSeo-ByPBKYph.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-D-THKYLJ.js
var import_jsx_runtime = require_jsx_runtime();
var ease = [
	.25,
	.46,
	.45,
	.94
];
var values = [
	{
		icon: Shield,
		title: "Fair play first",
		text: "Every prize tournament runs with statistical anomaly checks, an evidence-based dispute window and an audit trail on results."
	},
	{
		icon: Zap,
		title: "Built for real phones",
		text: "We develop and test against 2GB-RAM Android devices on unstable mobile data, because that is what most of our players actually use."
	},
	{
		icon: Trophy,
		title: "Skill, not chance",
		text: "VeloRix runs skill-based esports competitions. Results come from performance in the match, never from a random draw."
	},
	{
		icon: Users,
		title: "Community-run",
		text: "Formats, scoring and rules get changed based on player feedback, and we publish what changed in our changelog."
	}
];
var About = () => {
	useScrollToTop();
	useSeo({
		title: "About VeloRix Tournaments — Free Fire India & Mobile Esports Platform",
		description: "VeloRix Tournaments is an India-based skill-based esports platform for Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile. Learn who runs it and how fair play works.",
		path: "/about",
		keywords: ROUTE_KEYWORDS.about,
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: "VeloRix Tournaments",
			url: SITE_URL,
			email: "service.veloxyra@gmail.com",
			knowsAbout: ORGANIZATION_KNOWS_ABOUT,
			description: "India-based skill-based esports tournament platform for Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile."
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-mesh-gradient opacity-30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: "/",
						className: "group mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 transition-transform group-hover:-translate-x-1" }), "Back to home"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 24
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .5,
							ease
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mb-4 text-4xl font-bold text-foreground sm:text-5xl",
							children: "About VeloRix"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg leading-relaxed text-muted-foreground",
							children: "VeloRix Tournaments is an independent, India-based esports platform for mobile competitive gaming — Free Fire, BGMI, Call of Duty Mobile and more. We host structured tournaments, publish results transparently and write guides for players who want to get better."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-14",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-4 text-2xl font-bold text-foreground",
								children: "Why we started this"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
								children: "VeloRix began because we got scammed. We paid entry fees into a mobile tournament that never opened its room, and the organiser's account vanished the next morning. It was a small amount of money and an enormous amount of frustration — and after asking around, we learned that almost every competitive mobile player in India has the same story."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
								children: "So we built the thing we wished had existed: a tournament platform where rules are published before registration opens, where results carry an audit trail, where disputes get reviewed by an actual human within a defined window, and where the app runs properly on the budget Android phones most of our community plays on. We are a small independent team, not a funded studio, and every feature ships because a player asked for it."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-6 text-2xl font-bold text-foreground",
							children: "What we stand for"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									y: 20
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: {
									once: true,
									margin: "-40px"
								},
								transition: {
									duration: .45,
									ease,
									delay: i * .06
								},
								className: "rounded-xl border border-border bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.icon, { className: "mb-3 h-5 w-5 text-primary" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mb-2 text-base font-semibold text-foreground",
										children: v.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm leading-relaxed text-muted-foreground",
										children: v.text
									})
								]
							}, v.title))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-4 text-2xl font-bold text-foreground",
							children: "How VeloRix works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "space-y-3",
							children: [
								"Download the Android app and create an account with your in-game ID.",
								"Browse open tournaments. Each listing states the game, mode, slot count, scoring system, prize distribution and schedule up front.",
								"Register before the deadline. Room credentials are released to registered participants at a fixed time before the match.",
								"Play the match. Results are submitted with scoreboard evidence and posted to a public points table.",
								"Disputes open for a fixed window after results. Prize payouts release once that window closes."
							].map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 text-[15px] leading-[1.8] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-xs font-semibold text-primary",
									children: i + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
							}, step))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-4 text-2xl font-bold text-foreground",
								children: "Responsible competitive gaming"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
								children: "VeloRix hosts skill-based esports competitions. Outcomes depend on player performance in the match — there is no wagering, no game of chance and no random-outcome betting on the platform. Paid-entry tournaments are intended for participants who are 18 or older, or who have verified guardian consent where local law requires it, and we do not operate paid tournaments in jurisdictions where such contests are restricted."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-5 text-[15px] leading-[1.85] text-muted-foreground",
								children: "Competitive gaming should stay fun. Set a limit on what you spend on entry fees, take breaks between matches, and never treat tournament entry as a source of income. If gaming is affecting your sleep, studies, work or finances, step away and talk to someone you trust."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-12 rounded-xl border border-border bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mb-3 text-xl font-bold text-foreground",
								children: "Get in touch"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-[15px] leading-relaxed text-muted-foreground",
								children: "Questions about a tournament, a dispute, a partnership or press? We read everything that comes in."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/contact",
									className: "rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90",
									children: "Contact us"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/help",
									className: "rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/30",
									children: "Help centre"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = About;
//#endregion
export { SplitComponent as component };
