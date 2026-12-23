import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { U as ShieldCheck, et as Wrench, k as Link$1 } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
import { a as publicDb, i as normalizeMaintenance, t as DEFAULT_MAINTENANCE_MESSAGE } from "./adminControl-ShjlcOfR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/maintenance-CVGnmxIa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Maintenance.tsx";
var Maintenance = () => {
	const [message, setMessage] = (0, import_react.useState)(DEFAULT_MAINTENANCE_MESSAGE);
	(0, import_react.useEffect)(() => {
		publicDb.from("site_config").select("value").eq("key", "maintenance").maybeSingle().then(({ data }) => {
			setMessage(normalizeMaintenance(data?.value).message);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
		code: "503",
		badge: "Scheduled Maintenance",
		Icon: Wrench,
		title: "VeloRix is leveling up",
		description: message,
		errorTag: "STATUS: MAINTENANCE_MODE",
		secondaryAction: "reload",
		secondaryLabel: "Check Again"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 7
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link$1, {
		to: "/vx-control",
		"aria-label": "Admin",
		className: "fixed top-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur-md hover:bg-primary/10 transition-colors",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "h-3.5 w-3.5" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 9
		}, void 0), "Admin"]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 7
	}, void 0)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = Maintenance;
//#endregion
export { SplitComponent as component };
