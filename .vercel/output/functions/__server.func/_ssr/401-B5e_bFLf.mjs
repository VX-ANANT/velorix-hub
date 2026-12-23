import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { A as Lock } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/401-B5e_bFLf.js
var import_jsx_runtime = require_jsx_runtime();
var Error401 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "401",
	badge: "Unauthorized",
	Icon: Lock,
	title: "You need to log in to enter this lobby",
	description: "This area is for verified players only. Sign in to continue your session.",
	errorTag: "ERROR_CODE: UNAUTHORIZED",
	primaryLabel: "Back to Home"
});
var SplitComponent = Error401;
//#endregion
export { SplitComponent as component };
