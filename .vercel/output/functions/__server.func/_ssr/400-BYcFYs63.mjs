import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as AlertTriangle } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/400-BYcFYs63.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error400.tsx";
var Error400 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "400",
	badge: "Bad Request",
	Icon: AlertTriangle,
	title: "Your move didn't register",
	description: "Something in your request was malformed. Check your input and try again.",
	errorTag: "ERROR_CODE: BAD_REQUEST",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error400;
//#endregion
export { SplitComponent as component };
