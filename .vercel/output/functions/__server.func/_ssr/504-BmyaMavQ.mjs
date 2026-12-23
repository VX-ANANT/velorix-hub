import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as Hourglass } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/504-BmyaMavQ.js
var import_jsx_runtime = require_jsx_runtime();
var Error504 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "504",
	badge: "Gateway Timeout",
	Icon: Hourglass,
	title: "The server took too long to respond",
	description: "Our gateway gave up waiting. Network might be congested — try again.",
	errorTag: "ERROR_CODE: GATEWAY_TIMEOUT",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error504;
//#endregion
export { SplitComponent as component };
