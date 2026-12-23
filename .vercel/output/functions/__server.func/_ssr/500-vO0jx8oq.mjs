import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { B as ServerCrash } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/500-vO0jx8oq.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error500.tsx";
var Error500 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "500",
	badge: "Server Error",
	Icon: ServerCrash,
	title: "Our servers got knocked out",
	description: "Something broke on our end. Our team is already on it. Try again in a moment.",
	errorTag: "ERROR_CODE: INTERNAL_SERVER_ERROR",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error500;
//#endregion
export { SplitComponent as component };
