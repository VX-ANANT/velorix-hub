import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { S as DownloadCloud, T as Globe, U as ShieldCheck, X as Trophy, d as CheckCircle2, g as Clock3, t as Activity } from "./router-compat-DrZhVPAi.mjs";
import { s as motion } from "../_libs/framer-motion+[...].mjs";
import { n as Navbar, t as Footer } from "./Footer-BupubaOK.mjs";
import { n as publicRelease } from "./ssr.mjs";
import { t as BackButton } from "./BackButton-B-aLpGU1.mjs";
import { t as Skeleton } from "./skeleton-BXDNPuii.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/status-C1RYVof2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
		key: "downloads",
		name: "APK Downloads",
		description: `Current build (${publicRelease.version} · ${publicRelease.sizeLabel})`,
		icon: DownloadCloud,
		run: () => ping(publicRelease.url, { method: "HEAD" })
	},
	{
		key: "mcp",
		name: "MCP & Agent Server",
		description: "Streamable HTTP MCP endpoint for AI tools and integrations",
		icon: Trophy,
		run: () => ping(window.location.origin + "/mcp", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				accept: "application/json, text/event-stream"
			},
			body: JSON.stringify({
				jsonrpc: "2.0",
				id: 1,
				method: "ping"
			})
		})
	},
	{
		key: "docs",
		name: "API & Discovery Specs",
		description: "OpenAPI schema, llms.txt, and developer documentation",
		icon: ShieldCheck,
		run: () => ping(window.location.origin + "/openapi.json", { method: "HEAD" })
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "status-shell relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "download-page-glow absolute inset-x-0 top-20 h-80 pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "status-card p-6 sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-3 text-xs uppercase tracking-[0.32em] text-muted-foreground",
										children: "Website Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-3xl font-semibold leading-tight text-foreground sm:text-5xl",
										children: "VeloRix Platform Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base",
										children: "Live checks against the website, APK downloads, MCP endpoint, and public API specs. Refreshed every 60 seconds."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `status-banner status-banner--${overallTone} mt-6`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, { className: "h-5 w-5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-semibold text-foreground",
												children: overallLabel
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: lastChecked ? `Last checked ${lastChecked.toLocaleTimeString()}` : "Running first check…"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: runChecks,
												disabled: checking,
												className: "ml-auto rounded-full border border-primary/40 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/10 disabled:opacity-50 transition-colors",
												children: checking ? "Checking…" : "Re-check"
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "status-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-3 flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium",
												children: "Avg response"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-3xl font-semibold text-foreground",
											children: avgLatency !== null ? `${avgLatency}ms` : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 text-sm text-muted-foreground",
											children: [
												"Mean latency across the ",
												services.length,
												" live checks above."
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "status-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-3 flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium",
												children: "Last checked"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-3xl font-semibold text-foreground",
											children: lastChecked ? lastChecked.toLocaleTimeString() : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted-foreground",
											children: "Auto-refresh every 60 seconds. Tap re-check anytime."
										})
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto mt-10 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-semibold text-foreground",
								children: "How this works"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "status-card p-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base",
								children: "Each row below runs a real network request from your browser to the live VeloRix services. Green means the service responded normally, amber means it responded slowly, red means it didn't respond. No mock data."
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto mt-10 max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 flex items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-semibold text-foreground",
								children: "Live services"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-[0.24em] text-muted-foreground",
								children: "Live · auto-refresh 60s"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: services.map((service) => {
								const Icon = service.icon;
								const r = results[service.key];
								const chipClass = r.state === "down" ? "status-chip status-chip--minor" : r.state === "minor" ? "status-chip status-chip--minor" : r.state === "checking" ? "status-chip status-chip--operational opacity-60" : "status-chip status-chip--operational";
								const chipLabel = r.state === "down" ? "Down" : r.state === "minor" ? "Degraded" : r.state === "checking" ? "Checking…" : "Operational";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "status-card p-5 sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-lg font-medium",
												children: service.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: service.description
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: chipClass,
											children: chipLabel
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground",
										children: r.state === "checking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-3 w-24" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											children: r.detail
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.latencyMs !== null ? `${r.latencyMs}ms response` : "—" })] })
									})]
								}, service.name);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = StatusPage;
//#endregion
export { SplitComponent as component };
