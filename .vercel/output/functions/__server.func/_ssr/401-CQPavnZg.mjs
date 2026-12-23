import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { A as Lock } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/401-CQPavnZg.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error401.tsx";
var Error401 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "401",
	badge: "Unauthorized",
	Icon: Lock,
	title: "You need to log in to enter this lobby",
	description: "This area is for verified players only. Sign in to continue your session.",
	errorTag: "ERROR_CODE: UNAUTHORIZED",
	primaryLabel: "Back to Home"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error401;
//#endregion
export { SplitComponent as component };
