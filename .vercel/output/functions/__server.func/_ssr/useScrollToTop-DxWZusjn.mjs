import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { rt as useLocation$1 } from "./router-compat-FvVJgRNK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useScrollToTop-DxWZusjn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var useScrollToTop = () => {
	const { pathname } = useLocation$1();
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
};
//#endregion
export { useScrollToTop as t };
