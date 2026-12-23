import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { l as Cable } from "./router-compat-DrZhVPAi.mjs";
import { t as ErrorTemplate } from "./ErrorTemplate-B6u7rTOf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/502-CHSvPNdt.js
var import_jsx_runtime = require_jsx_runtime();
var Error502 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorTemplate, {
	code: "502",
	badge: "Bad Gateway",
	Icon: Cable,
	title: "Connection between squads broke",
	description: "One of our upstream servers gave us a bad response. We're rerouting now.",
	errorTag: "ERROR_CODE: BAD_GATEWAY",
	secondaryAction: "reload",
	secondaryLabel: "Retry"
});
var SplitComponent = Error502;
//#endregion
export { SplitComponent as component };
