import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { it as useNavigate$1, r as ArrowLeft } from "./router-compat-FvVJgRNK.mjs";
import { t as Button } from "./button-D4sceOmM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BackButton-CrP-1-Bq.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/BackButton.tsx";
var BackButton = () => {
	const navigate = useNavigate$1();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		variant: "ghost",
		size: "sm",
		onClick: () => navigate(-1),
		className: "mb-6 text-muted-foreground hover:text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, { className: "w-4 h-4 mr-2" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, void 0), "Back"]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 5
	}, void 0);
};
//#endregion
export { BackButton as t };
