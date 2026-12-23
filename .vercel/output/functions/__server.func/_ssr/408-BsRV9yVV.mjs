import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { h as Clock } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/408-BsRV9yVV.js
var import_jsx_runtime = require_jsx_runtime();
var Error408 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "408",
	badge: "Request Timeout",
	Icon: Clock,
	title: "The match timed out",
	description: "Server didn't get your request in time. Check your connection and try again.",
	errorTag: "ERROR_CODE: REQUEST_TIMEOUT",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error408;
//#endregion
export { SplitComponent as component };
