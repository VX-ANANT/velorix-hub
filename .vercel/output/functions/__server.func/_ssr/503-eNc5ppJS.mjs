import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { $ as WifiOff } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/503-eNc5ppJS.js
var import_jsx_runtime = require_jsx_runtime();
var Error503 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "503",
	badge: "Service Unavailable",
	Icon: WifiOff,
	title: "Servers are down for maintenance",
	description: "We're upgrading the arena. Come back in a bit — we'll be live again soon.",
	errorTag: "ERROR_CODE: SERVICE_UNAVAILABLE",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error503;
//#endregion
export { SplitComponent as component };
