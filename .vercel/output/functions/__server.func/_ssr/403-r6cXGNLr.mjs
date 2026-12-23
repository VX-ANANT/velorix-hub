import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { H as ShieldAlert } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/403-r6cXGNLr.js
var import_jsx_runtime = require_jsx_runtime();
var Error403 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "403",
	badge: "Forbidden",
	Icon: ShieldAlert,
	title: "Access denied, soldier",
	description: "You don't have clearance to enter this zone. Contact support if you think this is a mistake.",
	errorTag: "ERROR_CODE: FORBIDDEN"
});
var SplitComponent = Error403;
//#endregion
export { SplitComponent as component };
