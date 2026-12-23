import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { h as Clock } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/408-BKUZi8Qn.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error408.tsx";
var Error408 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "408",
	badge: "Request Timeout",
	Icon: Clock,
	title: "The match timed out",
	description: "Server didn't get your request in time. Check your connection and try again.",
	errorTag: "ERROR_CODE: REQUEST_TIMEOUT",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error408;
//#endregion
export { SplitComponent as component };
