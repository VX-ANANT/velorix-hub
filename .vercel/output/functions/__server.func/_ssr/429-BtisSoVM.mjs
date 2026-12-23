import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { nt as Zap } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/429-BtisSoVM.js
var import_jsx_runtime = require_jsx_runtime();
var Error429 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "429",
	badge: "Too Many Requests",
	Icon: Zap,
	title: "Slow down, champion",
	description: "You're firing requests too fast. Take a breather and try again in a moment.",
	errorTag: "ERROR_CODE: RATE_LIMITED",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error429;
//#endregion
export { SplitComponent as component };
