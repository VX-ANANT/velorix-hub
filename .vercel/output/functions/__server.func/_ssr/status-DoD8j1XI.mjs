import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { S as DownloadCloud, T as Globe, U as ShieldCheck, X as Trophy, d as CheckCircle2, g as Clock3, t as Activity } from "./router-compat-FvVJgRNK.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as Navbar, t as Footer } from "./Footer-DPCUva5i.mjs";
import { t as supabase } from "./client-DpH_OuKl.mjs";
import { t as BackButton } from "./BackButton-CrP-1-Bq.mjs";
import { t as Skeleton } from "./skeleton-BXqGTKub.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/status-DoD8j1XI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/Status.tsx";
var SUPABASE_URL = "https://pvzoeafqfkwfgiiflaol.supabase.co";
var SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB2em9lYWZxZmt3ZmdpaWZsYW9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5MzMxMzYsImV4cCI6MjA4NzUwOTEzNn0.fE4wau0tHvOlkiJw3qiLqz-TVAnVccrKLCS_3zZ5jGQ";
var ping = async (url, init) => {
	const start = performance.now();
	try {
		const res = await fetch(url, {
			cache: "no-store",
			...init
		});
		const latencyMs = Math.round(performance.now() - start);
		return {
			state: res.ok || res.status >= 400 && res.status < 500 ? latencyMs > 1500 ? "minor" : "operational" : "down",
			latencyMs,
			detail: `HTTP ${res.status} · ${latencyMs}ms`
		};
	} catch (err) {
		return {
			state: "down",
			latencyMs: null,
			detail: "Unreachable"
		};
	}
};
var services = [
	{
		key: "frontend",
		name: "Website & Routing",
		description: "Homepage, public pages, and CDN delivery",
		icon: Globe,
		run: () => ping(window.location.origin + "/", { method: "HEAD" })
	},
	{
		key: "database",
		name: "Database",
		description: "Live config, custom pages, and content reads",
		icon: ShieldCheck,
		run: async () => {
			const start = performance.now();
			const { error } = await supabase.from("site_config").select("key").limit(1);
			const latencyMs = Math.round(performance.now() - start);
			if (error) return {
				state: "down",
				latencyMs,
				detail: error.message
			};
			return {
				state: latencyMs > 1500 ? "minor" : "operational",
				latencyMs,
				detail: `${latencyMs}ms`
			};
		}
	},
	{
		key: "downloads",
		name: "Downloads",
		description: "APK delivery from storage bucket",
		icon: DownloadCloud,
		run: () => ping(`${SUPABASE_URL}/storage/v1/bucket/apk-files`, {
			method: "GET",
			headers: {
				apikey: SUPABASE_ANON,
				Authorization: `Bearer ${SUPABASE_ANON}`
			}
		})
	},
	{
		key: "edge",
		name: "Admin & Control",
		description: "Edge functions powering admin and tournament flows",
		icon: Trophy,
		run: () => ping(`${SUPABASE_URL}/functions/v1/admin-control`, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				apikey: SUPABASE_ANON,
				Authorization: `Bearer ${SUPABASE_ANON}`
			},
			body: JSON.stringify({ action: "ping" })
		})
	}
];
var StatusPage = () => {
	const [results, setResults] = (0, import_react.useState)(() => Object.fromEntries(services.map((s) => [s.key, {
		state: "checking",
		latencyMs: null,
		detail: "Checking…"
	}])));
	const [lastChecked, setLastChecked] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(false);
	const runChecks = (0, import_react.useCallback)(async () => {
		setChecking(true);
		const entries = await Promise.all(services.map(async (s) => [s.key, await s.run()]));
		setResults(Object.fromEntries(entries));
		setLastChecked(/* @__PURE__ */ new Date());
		setChecking(false);
	}, []);
	(0, import_react.useEffect)(() => {
		runChecks();
		const id = window.setInterval(runChecks, 6e4);
		return () => window.clearInterval(id);
	}, [runChecks]);
	const states = Object.values(results).map((r) => r.state);
	const anyDown = states.includes("down");
	const anyMinor = states.includes("minor");
	const overallLabel = states.every((s) => s === "checking") ? "Running live checks…" : anyDown ? "Service disruption detected" : anyMinor ? "Partial degradation" : "All systems operational";
	const overallTone = anyDown ? "down" : anyMinor ? "minor" : "operational";
	const latencies = Object.values(results).map((r) => r.latencyMs).filter((v) => v !== null);
	const avgLatency = latencies.length ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "status-shell relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 161,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 162,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "download-page-glow absolute inset-x-0 top-20 h-80 pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 163,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 165,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackButton, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 168,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.section, {
						className: "mx-auto max-w-5xl",
						initial: {
							opacity: 0,
							y: 20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .35 },
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "status-card p-6 sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mb-3 text-xs uppercase tracking-[0.32em] text-muted-foreground",
										children: "Website Status"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 178,
										columnNumber: 15
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
										className: "text-3xl font-semibold leading-tight text-foreground sm:text-5xl",
										children: "VeloRix Platform Status"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 181,
										columnNumber: 15
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base",
										children: "Live checks against the actual website, database, downloads, and edge services. Refreshed every 60 seconds."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 184,
										columnNumber: 15
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: `status-banner status-banner--${overallTone} mt-6`,
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckCircle2, { className: "h-5 w-5 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 189,
												columnNumber: 17
											}, void 0),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-sm font-semibold text-foreground",
												children: overallLabel
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 191,
												columnNumber: 19
											}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-xs text-muted-foreground",
												children: lastChecked ? `Last checked ${lastChecked.toLocaleTimeString()}` : "Running first check…"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 192,
												columnNumber: 19
											}, void 0)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 190,
												columnNumber: 17
											}, void 0),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
												type: "button",
												onClick: runChecks,
												disabled: checking,
												className: "ml-auto rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/10 disabled:opacity-50 transition-colors",
												children: checking ? "Checking…" : "Re-check"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 198,
												columnNumber: 17
											}, void 0)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 188,
										columnNumber: 15
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "status-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mb-3 flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Activity, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 212,
												columnNumber: 19
											}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-sm font-medium",
												children: "Avg response"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 213,
												columnNumber: 19
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 211,
											columnNumber: 17
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-3xl font-semibold text-foreground",
											children: avgLatency !== null ? `${avgLatency}ms` : "—"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 215,
											columnNumber: 17
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-2 text-sm text-muted-foreground",
											children: [
												"Mean latency across the ",
												services.length,
												" live checks above."
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 218,
											columnNumber: 17
										}, void 0)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 210,
									columnNumber: 15
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "status-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mb-3 flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Clock3, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 225,
												columnNumber: 19
											}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-sm font-medium",
												children: "Last checked"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 226,
												columnNumber: 19
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 224,
											columnNumber: 17
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-3xl font-semibold text-foreground",
											children: lastChecked ? lastChecked.toLocaleTimeString() : "—"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 228,
											columnNumber: 17
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-2 text-sm text-muted-foreground",
											children: "Auto-refresh every 60 seconds. Tap re-check anytime."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 231,
											columnNumber: 17
										}, void 0)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 223,
									columnNumber: 15
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 209,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 176,
							columnNumber: 11
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 170,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mx-auto mt-10 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mb-5 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "h-5 w-5 text-primary" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 241,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-2xl font-semibold text-foreground",
								children: "How this works"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 242,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 240,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "status-card p-6",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base",
								children: "Each row below runs a real network request from your browser to the live VeloRix services. Green means the service responded normally, amber means it responded slowly, red means it didn't respond. No mock data."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 246,
								columnNumber: 13
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 245,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 239,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mx-auto mt-10 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mb-5 flex items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-2xl font-semibold text-foreground",
								children: "Live services"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 254,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-xs uppercase tracking-[0.24em] text-muted-foreground",
								children: "Live · auto-refresh 60s"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 255,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 253,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-4",
							children: services.map((service) => {
								const Icon = service.icon;
								const r = results[service.key];
								const chipClass = r.state === "down" ? "status-chip status-chip--minor" : r.state === "minor" ? "status-chip status-chip--minor" : r.state === "checking" ? "status-chip status-chip--operational opacity-60" : "status-chip status-chip--operational";
								const chipLabel = r.state === "down" ? "Down" : r.state === "minor" ? "Degraded" : r.state === "checking" ? "Checking…" : "Operational";
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
									className: "status-card p-5 sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 286,
												columnNumber: 25
											}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
												className: "text-lg font-medium",
												children: service.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 287,
												columnNumber: 25
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 285,
											columnNumber: 23
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: service.description
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 289,
											columnNumber: 23
										}, void 0)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 284,
											columnNumber: 21
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: chipClass,
											children: chipLabel
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 292,
											columnNumber: 21
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 283,
										columnNumber: 19
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground",
										children: r.state === "checking" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Skeleton, { className: "h-3 w-40" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 298,
											columnNumber: 25
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Skeleton, { className: "h-3 w-24" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 299,
											columnNumber: 25
										}, void 0)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 297,
											columnNumber: 23
										}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-mono",
											children: r.detail
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 303,
											columnNumber: 25
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: r.latencyMs !== null ? `${r.latencyMs}ms response` : "—" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 304,
											columnNumber: 25
										}, void 0)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 302,
											columnNumber: 23
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 295,
										columnNumber: 19
									}, void 0)]
								}, service.name, true, {
									fileName: _jsxFileName,
									lineNumber: 282,
									columnNumber: 17
								}, void 0);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 260,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 252,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 167,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 316,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 160,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = StatusPage;
//#endregion
export { SplitComponent as component };
