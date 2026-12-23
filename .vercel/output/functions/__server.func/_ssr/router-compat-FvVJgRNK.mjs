import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useParams, S as useNavigate, p as useLocation, w as useRouter, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Cookie, n as Swords, o as Bug, r as Crosshair } from "../_libs/lucide-react.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { A as Crown$1, B as Activity$1, C as WifiSquare, D as Home2, E as Instagram$1, F as DocumentText, G as ArrowRight$1, H as Export, I as DocumentDownload, J as ArrowLeft2, K as ArrowRight2, L as Mobile, M as Add, N as Sms, O as Flash, P as Box, R as Gameboy, S as Warning2, T as TickCircle, U as ArrowUp2, V as Logout, W as ArrowRotateLeft, _ as Lock$1, a as Link2, b as Notification, c as Calendar$1, d as Setting2, f as Menu$1, g as ShieldCross, h as Shield$1, i as Profile, j as CloseSquare, k as Cup, l as Star$1, m as ShieldTick, n as Radio, o as Timer, p as More, q as ArrowLeft$1, r as UserAdd, s as Clock$1, t as CloudCross, u as MagicStar, v as Award$1, w as Trash, x as Global, y as Code1, z as CloudAdd } from "../_libs/iconsax-react+prop-types.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-compat-FvVJgRNK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/app/applet/src/lib/icons.tsx";
var wrap = (Ic) => ({ color = "currentColor", strokeWidth: _sw, size, className, ...rest }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ic, {
	variant: "Linear",
	color,
	size,
	className,
	...rest
}, void 0, false, {
	fileName: _jsxFileName$1,
	lineNumber: 29,
	columnNumber: 5
}, void 0);
var Activity = wrap(Activity$1);
var AlertTriangle = wrap(Warning2);
var ArrowLeft = wrap(ArrowLeft$1);
var ArrowRight = wrap(ArrowRight$1);
var ArrowUpRight = wrap(Export);
var Award = wrap(Award$1);
var Bell = wrap(Notification);
var Cable = wrap(Link2);
var Calendar = wrap(Calendar$1);
var CheckCircle2 = wrap(TickCircle);
var ChevronUp = wrap(ArrowUp2);
var ChevronLeft = wrap(ArrowLeft2);
var ChevronRight = wrap(ArrowRight2);
var Clock = wrap(Clock$1);
var Clock3 = wrap(Clock$1);
var CloudOff = wrap(CloudCross);
var Crown = wrap(Crown$1);
var Download = wrap(DocumentDownload);
var DownloadCloud = wrap(CloudAdd);
var FileText = wrap(DocumentText);
var Gamepad2 = wrap(Gameboy);
var Globe = wrap(Global);
var Home = wrap(Home2);
var Hourglass = wrap(Timer);
var Instagram = wrap(Instagram$1);
var Lock = wrap(Lock$1);
var LogOut = wrap(Logout);
var Mail = wrap(Sms);
var Menu = wrap(Menu$1);
var MoreHorizontal = wrap(More);
var Package = wrap(Box);
var Plus = wrap(Add);
var RadioTower = wrap(Radio);
var RotateCcw = wrap(ArrowRotateLeft);
var Save = wrap(DocumentDownload);
var ServerCrash = wrap(CloudCross);
var Shield = wrap(Shield$1);
var ShieldAlert = wrap(ShieldCross);
var ShieldCheck = wrap(ShieldTick);
var Smartphone = wrap(Mobile);
var Sparkles = wrap(MagicStar);
var Star = wrap(Star$1);
var Terminal = wrap(Code1);
var Trash2 = wrap(Trash);
var Trophy = wrap(Cup);
var UserPlus = wrap(UserAdd);
var Users = wrap(Profile);
var WifiOff = wrap(WifiSquare);
var Wrench = wrap(Setting2);
var X$1 = wrap(CloseSquare);
var Zap = wrap(Flash);
var Bug$1 = Bug;
var Crosshair$1 = Crosshair;
var Swords$1 = Swords;
var Cookie$1 = Cookie;
/**
* Router-compat shim — bridges @/lib/router-compat v6 call sites to
* @tanstack/react-router without hand-rewriting every component.
* This is the same load-bearing pattern used in Klar's dev-copy migration.
*/
var _jsxFileName = "/app/applet/src/lib/router-compat.tsx";
function parseTo(to) {
	const [beforeHash, hashStr] = (to ?? "").split("#");
	const [pathname, searchStr] = beforeHash.split("?");
	return {
		pathname: pathname || ".",
		search: searchStr ? Object.fromEntries(new URLSearchParams(searchStr)) : void 0,
		hash: hashStr || void 0
	};
}
function useNavigate$1() {
	const tsNav = useNavigate();
	const router = useRouter();
	return (0, import_react.useCallback)((to, options) => {
		if (typeof to === "number") {
			router.history.go(to);
			return;
		}
		const { pathname, search, hash } = parseTo(to);
		tsNav({
			to: pathname,
			search,
			hash,
			state: options?.state,
			replace: options?.replace
		});
	}, [tsNav, router]);
}
function useLocation$1() {
	const loc = useLocation();
	return (0, import_react.useMemo)(() => ({
		pathname: loc.pathname,
		search: loc.searchStr ? `?${loc.searchStr}` : "",
		hash: loc.hash ?? "",
		state: loc.state ?? null,
		key: loc.pathname + (loc.searchStr ?? "")
	}), [
		loc.pathname,
		loc.searchStr,
		loc.hash,
		loc.state
	]);
}
function useParams$1() {
	return useParams({ strict: false });
}
var Link$1 = (0, import_react.forwardRef)(function Link$2({ to, replace, state, children, ...rest }, ref) {
	const { pathname, search, hash } = parseTo(to);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
		ref,
		to: pathname,
		search,
		hash,
		replace,
		state,
		...rest ?? {},
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 130,
		columnNumber: 5
	}, this);
});
//#endregion
export { WifiOff as $, Lock as A, ServerCrash as B, FileText as C, Hourglass as D, Home as E, Package as F, Sparkles as G, ShieldAlert as H, Plus as I, Terminal as J, Star as K, RadioTower as L, Mail as M, Menu as N, Instagram as O, MoreHorizontal as P, Users as Q, RotateCcw as R, DownloadCloud as S, Globe as T, ShieldCheck as U, Shield as V, Smartphone as W, Trophy as X, Trash2 as Y, UserPlus as Z, CloudOff as _, ArrowUpRight as a, useParams$1 as at, Crown as b, Bug$1 as c, CheckCircle2 as d, Wrench as et, ChevronLeft as f, Clock3 as g, Clock as h, ArrowRight as i, useNavigate$1 as it, LogOut as j, Link$1 as k, Cable as l, ChevronUp as m, AlertTriangle as n, Zap as nt, Award as o, ChevronRight as p, Swords$1 as q, ArrowLeft as r, useLocation$1 as rt, Bell as s, Activity as t, X$1 as tt, Calendar as u, Cookie$1 as v, Gamepad2 as w, Download as x, Crosshair$1 as y, Save as z };
