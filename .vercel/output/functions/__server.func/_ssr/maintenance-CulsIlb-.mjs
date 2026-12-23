import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { U as ShieldCheck, et as Wrench, k as Link$1 } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
import { a as normalizeMaintenance, o as publicDb, r as isBackendEnabled, t as DEFAULT_MAINTENANCE_MESSAGE } from "./adminControl-CbHMYdG8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/maintenance-CulsIlb-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Maintenance = () => {
	const [message, setMessage] = (0, import_react.useState)(DEFAULT_MAINTENANCE_MESSAGE);
	(0, import_react.useEffect)(() => {
		if (!isBackendEnabled) return;
		publicDb.from("site_config").select("value").eq("key", "maintenance").maybeSingle().then(({ data }) => {
			setMessage(normalizeMaintenance(data?.value).message);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
		code: "503",
		badge: "Scheduled Maintenance",
		Icon: Wrench,
		title: "VeloRix is leveling up",
		description: message,
		errorTag: "STATUS: MAINTENANCE_MODE",
		secondaryAction: "reload",
		secondaryLabel: "Check Again"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
		to: "/vx-control",
		"aria-label": "Admin",
		className: "fixed top-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur-md hover:bg-primary/10 transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), "Admin"]
	})] });
};
var SplitComponent = Maintenance;
//#endregion
export { SplitComponent as component };
