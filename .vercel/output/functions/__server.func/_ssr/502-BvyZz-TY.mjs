import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { l as Cable } from "./router-compat-FvVJgRNK.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B0u0QuGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/502-BvyZz-TY.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/pages/errors/Error502.tsx";
var Error502 = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorTemplate, {
	code: "502",
	badge: "Bad Gateway",
	Icon: Cable,
	title: "Connection between squads broke",
	description: "One of our upstream servers gave us a bad response. We're rerouting now.",
	errorTag: "ERROR_CODE: BAD_GATEWAY",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 5,
	columnNumber: 3
}, void 0);
var SplitComponent = Error502;
//#endregion
export { SplitComponent as component };
