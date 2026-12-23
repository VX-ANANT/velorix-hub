import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as AlertTriangle } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/400-DJhdQbtW.js
var import_jsx_runtime = require_jsx_runtime();
var Error400 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "400",
	badge: "Bad Request",
	Icon: AlertTriangle,
	title: "Your move didn't register",
	description: "Something in your request was malformed. Check your input and try again.",
	errorTag: "ERROR_CODE: BAD_REQUEST",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error400;
//#endregion
export { SplitComponent as component };
