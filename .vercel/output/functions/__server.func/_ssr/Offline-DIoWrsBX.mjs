import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as CloudOff } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Offline-DIoWrsBX.js
var import_jsx_runtime = require_jsx_runtime();
var Offline = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "OFF",
	badge: "No Connection",
	Icon: CloudOff,
	title: "You're offline",
	description: "We can't reach the servers. Check your internet connection and try again.",
	errorTag: "STATUS: NETWORK_OFFLINE",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
//#endregion
export { Offline as t };
