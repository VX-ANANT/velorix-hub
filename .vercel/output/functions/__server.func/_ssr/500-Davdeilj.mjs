import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { B as ServerCrash } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/500-Davdeilj.js
var import_jsx_runtime = require_jsx_runtime();
var Error500 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "500",
	badge: "Server Error",
	Icon: ServerCrash,
	title: "Our servers got knocked out",
	description: "Something broke on our end. Our team is already on it. Try again in a moment.",
	errorTag: "ERROR_CODE: INTERNAL_SERVER_ERROR",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error500;
//#endregion
export { SplitComponent as component };
