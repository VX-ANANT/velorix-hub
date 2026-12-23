import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { nt as Zap } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/429-Dcb5AAeh.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error429.tsx";
var Error429 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "429",
	badge: "Too Many Requests",
	Icon: Zap,
	title: "Slow down, champion",
	description: "You're firing requests too fast. Take a breather and try again in a moment.",
	errorTag: "ERROR_CODE: RATE_LIMITED",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error429;
//#endregion
export { SplitComponent as component };
