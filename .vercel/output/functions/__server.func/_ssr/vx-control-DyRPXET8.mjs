import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { C as FileText, I as Plus, K as Star, L as RadioTower, Y as Trash2, et as Wrench, it as useNavigate$1, j as LogOut, k as Link$1, z as Save } from "./router-compat-DrZhVPAi.mjs";
import { n as cn } from "./animated-button-Bmck6KXV.mjs";
import { a as normalizeMaintenance, i as isSessionExpired, n as adminControl, o as publicDb, r as isBackendEnabled, s as withTimeout, t as DEFAULT_MAINTENANCE_MESSAGE } from "./adminControl-CbHMYdG8.mjs";
import { n as Navbar, t as Footer } from "./Footer-BupubaOK.mjs";
import { t as Button } from "./button-BmFvWDes.mjs";
import { t as Input } from "./input-Clmifcfv.mjs";
import { t as useToast } from "./use-toast-BYwSFv4A.mjs";
import { i as normalizeSocialProof, n as SOCIAL_PROOF_KEY, r as fetchSocialProof, t as DEFAULT_SOCIAL_PROOF } from "./socialProof-DLlVjnBM.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vx-control-DyRPXET8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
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
	const [loading, setLoading] = (0, import_react.useState)(isBackendEnabled);
	const [loadError, setLoadError] = (0, import_react.useState)(isBackendEnabled ? "" : "This site runs in standalone mode. No admin backend is connected.");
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
		if (!token || !isBackendEnabled) return;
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
		if (!isBackendEnabled) return;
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
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background text-foreground",
		children: "Loading control room..."
	});
	if (loadError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background px-4 text-center text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card max-w-md p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm uppercase tracking-[0.28em] text-primary",
					children: "Control room offline"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-3xl font-bold",
					children: "Backend is waking up"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-6 text-muted-foreground",
					children: loadError
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => window.location.reload(),
						children: "Retry"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: logout,
						children: "Back to login"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-dark-gradient pointer-events-none" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scan-lines pointer-events-none absolute inset-0 opacity-30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "container relative z-10 mx-auto px-4 pt-32 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioTower, { className: "h-4 w-4" }), " Private Control"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-4xl font-bold text-foreground sm:text-6xl",
							children: "VeloRix command panel"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: logout,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Exit"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-5 lg:grid-cols-[0.8fr_1.2fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-2xl font-semibold text-foreground",
											children: "Maintenance"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: maintenance.enabled,
										onCheckedChange: (value) => {
											setMaintenance((prev) => ({
												...prev,
												enabled: value
											}));
											saveMaintenance(value);
										}
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: maintenance.message,
									onChange: (event) => setMaintenance((prev) => ({
										...prev,
										message: event.target.value
									})),
									className: "min-h-28"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "mt-4 w-full",
									onClick: () => saveMaintenance(),
									disabled: saving,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Save maintenance text"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-2xl font-semibold text-foreground",
											children: "Custom page"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: () => setCurrent(blankPage),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "slug like diwali-cup",
										value: current.slug,
										onChange: (event) => setCurrent({
											...current,
											slug: event.target.value
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										placeholder: "page title",
										value: current.title,
										onChange: (event) => setCurrent({
											...current,
											title: event.target.value
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									className: "mt-3",
									placeholder: "subtitle",
									value: current.subtitle ?? "",
									onChange: (event) => setCurrent({
										...current,
										subtitle: event.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									className: "mt-3 min-h-56",
									placeholder: "Write page content here...",
									value: current.content,
									onChange: (event) => setCurrent({
										...current,
										content: event.target.value
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-3 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											checked: current.published,
											onCheckedChange: (value) => setCurrent({
												...current,
												published: value
											})
										}), " Publish page"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: savePage,
										disabled: saving,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Save page"]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-6 grid gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "glass-card p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-2xl font-semibold text-foreground",
										children: "Social proof"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-4 text-sm text-muted-foreground",
									children: "Only real numbers, please. Leave a field at 0 and that stat stays hidden on the homepage."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Rating (0-5)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												step: "0.1",
												min: "0",
												max: "5",
												value: socialProof.rating,
												onChange: (event) => setSocialProof({
													...socialProof,
													rating: Number(event.target.value)
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Review count", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: "0",
												value: socialProof.reviews,
												onChange: (event) => setSocialProof({
													...socialProof,
													reviews: Number(event.target.value)
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Tournaments hosted", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: "0",
												value: socialProof.tournamentsHosted,
												onChange: (event) => setSocialProof({
													...socialProof,
													tournamentsHosted: Number(event.target.value)
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-sm text-muted-foreground",
											children: ["Payouts sent", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: "0",
												value: socialProof.payoutsSent,
												onChange: (event) => setSocialProof({
													...socialProof,
													payoutsSent: Number(event.target.value)
												})
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 grid gap-4",
									children: socialProof.testimonials.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/60 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-3 sm:grid-cols-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													placeholder: "Player name",
													value: item.name,
													onChange: (event) => setSocialProof({
														...socialProof,
														testimonials: socialProof.testimonials.map((entry, i) => i === index ? {
															...entry,
															name: event.target.value
														} : entry)
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													placeholder: "In-game name / handle",
													value: item.handle,
													onChange: (event) => setSocialProof({
														...socialProof,
														testimonials: socialProof.testimonials.map((entry, i) => i === index ? {
															...entry,
															handle: event.target.value
														} : entry)
													})
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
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
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "destructive",
												size: "sm",
												className: "mt-3",
												onClick: () => setSocialProof({
													...socialProof,
													testimonials: socialProof.testimonials.filter((_, i) => i !== index)
												}),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Remove"]
											})
										]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-col gap-3 sm:flex-row sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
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
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add testimonial"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										onClick: saveSocialProof,
										disabled: saving,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Save social proof"]
									})]
								})
							]
						}), sortedPages.map((page) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "glass-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-semibold text-foreground",
								children: page.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"/p/",
									page.slug,
									" · ",
									page.published ? "Live" : "Draft"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [
									page.published ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: `/p/${page.slug}`,
											children: "View"
										})
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "secondary",
										onClick: () => setCurrent(page),
										children: "Edit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "destructive",
										size: "icon",
										onClick: () => deletePage(page.slug),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})
								]
							})]
						}, page.slug))]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
};
var SplitComponent = AdminPanel;
//#endregion
export { SplitComponent as component };
