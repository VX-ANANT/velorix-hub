import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { it as useNavigate$1, r as ArrowLeft } from "./router-compat-DrZhVPAi.mjs";
import { t as Button } from "./button-BmFvWDes.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BackButton-B-aLpGU1.js
var import_jsx_runtime = require_jsx_runtime();
var BackButton = () => {
	const navigate = useNavigate$1();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "ghost",
		size: "sm",
		onClick: () => navigate(-1),
		className: "mb-6 text-muted-foreground hover:text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 mr-2" }), "Back"]
	});
};
//#endregion
export { BackButton as t };
