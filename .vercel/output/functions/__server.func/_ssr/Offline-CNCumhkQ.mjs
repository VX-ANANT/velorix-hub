import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { _ as CloudOff } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Offline-CNCumhkQ.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Offline.tsx";
var Offline = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "OFF",
	badge: "No Connection",
	Icon: CloudOff,
	title: "You're offline",
	description: "We can't reach the servers. Check your internet connection and try again.",
	errorTag: "STATUS: NETWORK_OFFLINE",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
//#endregion
export { Offline as t };
