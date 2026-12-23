import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { C as FileText, I as Plus, K as Star, L as RadioTower, Y as Trash2, et as Wrench, it as useNavigate$1, j as LogOut, k as Link$1, z as Save } from "./router-compat-FvVJgRNK.mjs";
import { n as cn } from "./animated-button-BbRbPcdU.mjs";
import { n as Navbar, t as Footer } from "./Footer-DPCUva5i.mjs";
import { a as publicDb, i as normalizeMaintenance, n as adminControl, o as withTimeout, r as isSessionExpired, t as DEFAULT_MAINTENANCE_MESSAGE } from "./adminControl-ShjlcOfR.mjs";
import { t as Button } from "./button-D4sceOmM.mjs";
import { t as Input } from "./input-ETdVvZOT.mjs";
import { t as useToast } from "./use-toast-BYwSFv4A.mjs";
import { i as normalizeSocialProof, n as SOCIAL_PROOF_KEY, r as fetchSocialProof, t as DEFAULT_SOCIAL_PROOF } from "./socialProof-DPiK6WEK.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vx-control-BGZedzSR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$2 = "/app/applet/src/components/ui/switch.tsx";
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch$1, {
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SwitchThumb, { className: cn("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0") }, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 18,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName$2,
	lineNumber: 10,
	columnNumber: 3
}, void 0));
Switch.displayName = Switch$1.displayName;
var _jsxFileName$1 = "/app/applet/src/components/ui/textarea.tsx";
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("textarea", {
		className: cn("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", className),
		ref,
		...props
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 9,
		columnNumber: 5
	}, void 0);
});
Textarea.displayName = "Textarea";
var _jsxFileName = "/app/applet/src/pages/AdminPanel.tsx";
var SESSION_KEY = "vx-admin-session";
var blankPage = {
	slug: "",
	title: "",
	subtitle: "",
	content: "",
	published: false
};
var AdminPanel = () => {
	const navigate = useNavigate$1();
	const { toast } = useToast();
	const [token, setToken] = (0, import_react.useState)("");
	const [pages, setPages] = (0, import_react.useState)([]);
	const [current, setCurrent] = (0, import_react.useState)(blankPage);
	const [maintenance, setMaintenance] = (0, import_react.useState)({
		enabled: false,
		message: DEFAULT_MAINTENANCE_MESSAGE
	});
	const [socialProof, setSocialProof] = (0, import_react.useState)(DEFAULT_SOCIAL_PROOF);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [loadError, setLoadError] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const sortedPages = (0, import_react.useMemo)(() => [...pages].sort((a, b) => a.slug.localeCompare(b.slug)), [pages]);
	(0, import_react.useEffect)(() => {
		const saved = sessionStorage.getItem(SESSION_KEY);
		if (!saved) {
			navigate("/crew", { replace: true });
			return;
		}
		setToken(saved);
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		if (!token) return;
		const load = async () => {
			setLoading(true);
			setLoadError("");
			try {
				const { pages: adminPages } = await adminControl({
					action: "list_pages",
					token
				});
				setPages(adminPages ?? []);
				const config = await withTimeout(publicDb.from("site_config").select("value").eq("key", "maintenance").maybeSingle(), "Maintenance status took too long, using safe default.").catch(() => null);
				setMaintenance(normalizeMaintenance(config?.data?.value));
				setSocialProof(await fetchSocialProof());
			} catch (err) {
				if (isSessionExpired(err)) {
					sessionStorage.removeItem(SESSION_KEY);
					toast({
						title: "Session expired",
						description: "Please sign in again.",
						variant: "destructive"
					});
					navigate("/crew", { replace: true });
					return;
				}
				setLoadError(err instanceof Error ? err.message : "Backend did not respond. Try again.");
				toast({
					title: "Control room not ready",
					description: err instanceof Error ? err.message : "Try again",
					variant: "destructive"
				});
			} finally {
				setLoading(false);
			}
		};
		load();
	}, [
		navigate,
		toast,
		token
	]);
	(0, import_react.useEffect)(() => {
		const pagesChannel = publicDb.channel("vx-admin-pages").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "custom_pages"
		}, () => {
			if (!token) return;
			adminControl({
				action: "list_pages",
				token
			}).then((data) => setPages(data.pages ?? [])).catch(() => null);
		}).subscribe();
		const configChannel = publicDb.channel("vx-admin-config").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "site_config",
			filter: "key=eq.maintenance"
		}, (payload) => {
			setMaintenance(normalizeMaintenance(payload.new?.value));
		}).subscribe();
		return () => {
			publicDb.removeChannel(pagesChannel);
			publicDb.removeChannel(configChannel);
		};
	}, [token]);
	const saveMaintenance = async (enabled = maintenance.enabled) => {
		if (!token) return;
		setSaving(true);
		try {
			const data = await adminControl({
				action: "set_maintenance",
				token,
				enabled,
				message: maintenance.message
			});
			setMaintenance(normalizeMaintenance(data.config.value));
			toast({
				title: enabled ? "Maintenance ON" : "Maintenance OFF",
				description: "Visitors will see the latest state live."
			});
		} catch (err) {
			toast({
				title: "Could not update",
				description: err instanceof Error ? err.message : "Try again",
				variant: "destructive"
			});
		} finally {
			setSaving(false);
		}
	};
	const saveSocialProof = async () => {
		if (!token) return;
		setSaving(true);
		try {
			const data = await adminControl({
				action: "save_settings",
				token,
				key: SOCIAL_PROOF_KEY,
				value: socialProof
			});
			setSocialProof(normalizeSocialProof(data.setting.value));
			toast({
				title: "Social proof saved",
				description: "Homepage updates for visitors right away."
			});
		} catch (err) {
			toast({
				title: "Could not save",
				description: err instanceof Error ? err.message : "Try again",
				variant: "destructive"
			});
		} finally {
			setSaving(false);
		}
	};
	const savePage = async () => {
		if (!token) return;
		setSaving(true);
		try {
			const data = await adminControl({
				action: "save_page",
				token,
				page: current
			});
			setCurrent(data.page);
			setPages((items) => [data.page, ...items.filter((item) => item.slug !== data.page.slug)]);
			toast({
				title: "Page saved",
				description: data.page.published ? `/p/${data.page.slug} is live.` : "Saved as draft."
			});
		} catch (err) {
			toast({
				title: "Page not saved",
				description: err instanceof Error ? err.message : "Check fields",
				variant: "destructive"
			});
		} finally {
			setSaving(false);
		}
	};
	const deletePage = async (slug) => {
		if (!token || !slug) return;
		setSaving(true);
		try {
			await adminControl({
				action: "delete_page",
				token,
				slug
			});
			setPages((items) => items.filter((item) => item.slug !== slug));
			if (current.slug === slug) setCurrent(blankPage);
			toast({
				title: "Page deleted",
				description: `${slug} removed from CMS.`
			});
		} catch (err) {
			toast({
				title: "Delete failed",
				description: err instanceof Error ? err.message : "Try again",
				variant: "destructive"
			});
		} finally {
			setSaving(false);
		}
	};
	const logout = () => {
		sessionStorage.removeItem(SESSION_KEY);
		navigate("/crew", { replace: true });
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid min-h-screen place-items-center bg-background text-foreground",
		children: "Loading control room..."
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 181,
		columnNumber: 12
	}, void 0);
	if (loadError) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid min-h-screen place-items-center bg-background px-4 text-center text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "glass-card max-w-md p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm uppercase tracking-[0.28em] text-primary",
					children: "Control room offline"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 188,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-3 text-3xl font-bold",
					children: "Backend is waking up"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 189,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-3 text-sm leading-6 text-muted-foreground",
					children: loadError
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 190,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						onClick: () => window.location.reload(),
						children: "Retry"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 192,
						columnNumber: 13
					}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						variant: "outline",
						onClick: logout,
						children: "Back to login"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 193,
						columnNumber: 13
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 191,
					columnNumber: 11
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 187,
			columnNumber: 9
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 186,
		columnNumber: 7
	}, void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 202,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-30" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 203,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 204,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioTower, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 210,
								columnNumber: 15
							}, void 0), " Private Control"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 209,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "text-4xl font-bold text-foreground sm:text-6xl",
							children: "VeloRix command panel"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 212,
							columnNumber: 13
						}, void 0)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 208,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "outline",
							onClick: logout,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LogOut, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 214,
								columnNumber: 54
							}, void 0), " Exit"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 214,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 207,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "grid gap-5 lg:grid-cols-[0.8fr_1.2fr]",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mb-5 flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Wrench, { className: "h-5 w-5 text-primary" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 221,
											columnNumber: 17
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
											className: "text-2xl font-semibold text-foreground",
											children: "Maintenance"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 222,
											columnNumber: 17
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 220,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch, {
										checked: maintenance.enabled,
										onCheckedChange: (value) => {
											setMaintenance((prev) => ({
												...prev,
												enabled: value
											}));
											saveMaintenance(value);
										}
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 224,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 219,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
									value: maintenance.message,
									onChange: (event) => setMaintenance((prev) => ({
										...prev,
										message: event.target.value
									})),
									className: "min-h-28"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 226,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									className: "mt-4 w-full",
									onClick: () => saveMaintenance(),
									disabled: saving,
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Save, { className: "h-4 w-4" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 227,
										columnNumber: 97
									}, void 0), " Save maintenance text"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 227,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 218,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mb-5 flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileText, { className: "h-5 w-5 text-primary" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 233,
											columnNumber: 17
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
											className: "text-2xl font-semibold text-foreground",
											children: "Custom page"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 234,
											columnNumber: 17
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 232,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										variant: "outline",
										onClick: () => setCurrent(blankPage),
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 236,
											columnNumber: 79
										}, void 0), " New"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 236,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 231,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										placeholder: "slug like diwali-cup",
										value: current.slug,
										onChange: (event) => setCurrent({
											...current,
											slug: event.target.value
										})
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 239,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										placeholder: "page title",
										value: current.title,
										onChange: (event) => setCurrent({
											...current,
											title: event.target.value
										})
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 240,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 238,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									className: "mt-3",
									placeholder: "subtitle",
									value: current.subtitle ?? "",
									onChange: (event) => setCurrent({
										...current,
										subtitle: event.target.value
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 242,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
									className: "mt-3 min-h-56",
									placeholder: "Write page content here...",
									value: current.content,
									onChange: (event) => setCurrent({
										...current,
										content: event.target.value
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 243,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
										className: "flex items-center gap-3 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch, {
											checked: current.published,
											onCheckedChange: (value) => setCurrent({
												...current,
												published: value
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 245,
											columnNumber: 88
										}, void 0), " Publish page"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 245,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										onClick: savePage,
										disabled: saving,
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Save, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 246,
											columnNumber: 60
										}, void 0), " Save page"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 246,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 244,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 217,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mt-6 grid gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mb-5 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Star, { className: "h-5 w-5 text-primary" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 254,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
										className: "text-2xl font-semibold text-foreground",
										children: "Social proof"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 255,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 253,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mb-4 text-sm text-muted-foreground",
									children: "Only real numbers, please. Leave a field at 0 and that stat stays hidden on the homepage."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 257,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Rating (0-5)", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												type: "number",
												step: "0.1",
												min: "0",
												max: "5",
												value: socialProof.rating,
												onChange: (event) => setSocialProof({
													...socialProof,
													rating: Number(event.target.value)
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 263,
												columnNumber: 17
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 261,
											columnNumber: 15
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Review count", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												type: "number",
												min: "0",
												value: socialProof.reviews,
												onChange: (event) => setSocialProof({
													...socialProof,
													reviews: Number(event.target.value)
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 274,
												columnNumber: 17
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 272,
											columnNumber: 15
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Tournaments hosted", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												type: "number",
												min: "0",
												value: socialProof.tournamentsHosted,
												onChange: (event) => setSocialProof({
													...socialProof,
													tournamentsHosted: Number(event.target.value)
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 283,
												columnNumber: 17
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 281,
											columnNumber: 15
										}, void 0),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Payouts sent", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												type: "number",
												min: "0",
												value: socialProof.payoutsSent,
												onChange: (event) => setSocialProof({
													...socialProof,
													payoutsSent: Number(event.target.value)
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 294,
												columnNumber: 17
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 292,
											columnNumber: 15
										}, void 0)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 260,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-5 grid gap-4",
									children: socialProof.testimonials.map((item, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "rounded-xl border border-border/60 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "grid gap-3 sm:grid-cols-2",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
													placeholder: "Player name",
													value: item.name,
													onChange: (event) => setSocialProof({
														...socialProof,
														testimonials: socialProof.testimonials.map((entry, i) => i === index ? {
															...entry,
															name: event.target.value
														} : entry)
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 307,
													columnNumber: 21
												}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
													placeholder: "In-game name / handle",
													value: item.handle,
													onChange: (event) => setSocialProof({
														...socialProof,
														testimonials: socialProof.testimonials.map((entry, i) => i === index ? {
															...entry,
															handle: event.target.value
														} : entry)
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 319,
													columnNumber: 21
												}, void 0)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 306,
												columnNumber: 19
											}, void 0),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
												className: "mt-3 min-h-20",
												placeholder: "What did they say?",
												value: item.quote,
												onChange: (event) => setSocialProof({
													...socialProof,
													testimonials: socialProof.testimonials.map((entry, i) => i === index ? {
														...entry,
														quote: event.target.value
													} : entry)
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 332,
												columnNumber: 19
											}, void 0),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
												variant: "destructive",
												size: "sm",
												className: "mt-3",
												onClick: () => setSocialProof({
													...socialProof,
													testimonials: socialProof.testimonials.filter((_, i) => i !== index)
												}),
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trash2, { className: "h-4 w-4" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 356,
													columnNumber: 21
												}, void 0), " Remove"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 345,
												columnNumber: 19
											}, void 0)
										]
									}, index, true, {
										fileName: _jsxFileName,
										lineNumber: 305,
										columnNumber: 17
									}, void 0))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 303,
									columnNumber: 13
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 flex flex-col gap-3 sm:flex-row sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										variant: "outline",
										disabled: socialProof.testimonials.length >= 6,
										onClick: () => setSocialProof({
											...socialProof,
											testimonials: [...socialProof.testimonials, {
												name: "",
												handle: "",
												quote: ""
											}]
										}),
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 373,
											columnNumber: 17
										}, void 0), " Add testimonial"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 363,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										onClick: saveSocialProof,
										disabled: saving,
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Save, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 376,
											columnNumber: 17
										}, void 0), " Save social proof"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 375,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 362,
									columnNumber: 13
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 252,
							columnNumber: 11
						}, void 0), sortedPages.map((page) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
							className: "glass-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-lg font-semibold text-foreground",
								children: page.title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 384,
								columnNumber: 17
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"/p/",
									page.slug,
									" · ",
									page.published ? "Live" : "Draft"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 385,
								columnNumber: 17
							}, void 0)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 383,
								columnNumber: 15
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex gap-2",
								children: [
									page.published ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										variant: "outline",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
											to: `/p/${page.slug}`,
											children: "View"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 388,
											columnNumber: 69
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 388,
										columnNumber: 35
									}, void 0) : null,
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										variant: "secondary",
										onClick: () => setCurrent(page),
										children: "Edit"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 389,
										columnNumber: 17
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										variant: "destructive",
										size: "icon",
										onClick: () => deletePage(page.slug),
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trash2, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 390,
											columnNumber: 97
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 390,
										columnNumber: 17
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 387,
								columnNumber: 15
							}, void 0)]
						}, page.slug, true, {
							fileName: _jsxFileName,
							lineNumber: 382,
							columnNumber: 13
						}, void 0))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 251,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 206,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 397,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 201,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = AdminPanel;
//#endregion
export { SplitComponent as component };
