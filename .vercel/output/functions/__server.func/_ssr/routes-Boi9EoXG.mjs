import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { qt as isRedirect, w as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ChevronDown } from "../_libs/lucide-react.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { K as Star, Q as Users, U as ShieldCheck, V as Shield, W as Smartphone, X as Trophy, Z as UserPlus, f as ChevronLeft, i as ArrowRight, it as useNavigate$1, m as ChevronUp, nt as Zap, o as Award, p as ChevronRight, s as Bell, w as Gamepad2, x as Download } from "./router-compat-FvVJgRNK.mjs";
import { a as useMotionValue, c as AnimatePresence, i as useTransform, n as useReducedMotion, o as useScroll, r as useSpring, s as motion, t as useInView } from "../_libs/framer-motion+[...].mjs";
import { n as cn, t as AnimatedButton } from "./animated-button-BbRbPcdU.mjs";
import { a as playSound, i as playExternalLinkSound, n as Navbar, r as playDownloadSound, t as Footer } from "./Footer-DPCUva5i.mjs";
import { t as publicRelease } from "./releases-iu9qpLsW.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as faqs } from "./faqs-b_Ndtk1y.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-Cus75-Gl.mjs";
import { t as Skeleton } from "./skeleton-BXqGTKub.mjs";
import { r as fetchSocialProof } from "./socialProof-DPiK6WEK.mjs";
import { a as Program, i as Renderer, n as Color, r as Mesh, t as Triangle } from "../_libs/ogl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Boi9EoXG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var _jsxFileName$18 = "/app/applet/src/components/reactbits/Aurora.tsx";
var VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;
var FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {              \
  int index = 0;                                            \
  for (int i = 0; i < 2; i++) {                               \
     ColorStop currentColor = colors[i];                    \
     bool isInBetween = currentColor.position <= factor;    \
     index = int(mix(float(index), float(i), float(isInBetween))); \
  }                                                         \
  ColorStop currentColor = colors[index];                   \
  ColorStop nextColor = colors[index + 1];                  \
  float range = nextColor.position - currentColor.position; \
  float lerpFactor = (factor - currentColor.position) / range; \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor); \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`;
function Aurora(props) {
	const { colorStops = [
		"#FF1288",
		"#DE4A63",
		"#E92042"
	], amplitude = 1, blend = .5 } = props;
	const propsRef = (0, import_react.useRef)(props);
	propsRef.current = props;
	const ctnDom = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const ctn = ctnDom.current;
		if (!ctn) return;
		if (/bot|crawler|spider|Google-InspectionTool|Lighthouse/i.test(navigator.userAgent)) return;
		let renderer;
		try {
			renderer = new Renderer({
				alpha: true,
				premultipliedAlpha: true,
				antialias: true
			});
		} catch {
			return;
		}
		const gl = renderer.gl;
		if (!gl) return;
		gl.clearColor(0, 0, 0, 0);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.canvas.style.backgroundColor = "transparent";
		let program;
		function resize() {
			if (!ctn) return;
			const width = ctn.offsetWidth;
			const height = ctn.offsetHeight;
			renderer.setSize(width, height);
			if (program) program.uniforms.uResolution.value = [width, height];
		}
		window.addEventListener("resize", resize);
		const geometry = new Triangle(gl);
		if (geometry.attributes.uv) delete geometry.attributes.uv;
		const colorStopsArray = colorStops.map((hex) => {
			const c = new Color(hex);
			return [
				c.r,
				c.g,
				c.b
			];
		});
		program = new Program(gl, {
			vertex: VERT,
			fragment: FRAG,
			uniforms: {
				uTime: { value: 0 },
				uAmplitude: { value: amplitude },
				uColorStops: { value: colorStopsArray },
				uResolution: { value: [ctn.offsetWidth, ctn.offsetHeight] },
				uBlend: { value: blend }
			}
		});
		const mesh = new Mesh(gl, {
			geometry,
			program
		});
		ctn.appendChild(gl.canvas);
		let animateId = 0;
		const update = (t) => {
			animateId = requestAnimationFrame(update);
			const { time = t * .01, speed = 1 } = propsRef.current;
			if (!program) return;
			program.uniforms.uTime.value = time * speed * .1;
			program.uniforms.uAmplitude.value = propsRef.current.amplitude ?? 1;
			program.uniforms.uBlend.value = propsRef.current.blend ?? blend;
			const stops = propsRef.current.colorStops ?? colorStops;
			program.uniforms.uColorStops.value = stops.map((hex) => {
				const c = new Color(hex);
				return [
					c.r,
					c.g,
					c.b
				];
			});
			renderer.render({ scene: mesh });
		};
		animateId = requestAnimationFrame(update);
		resize();
		return () => {
			cancelAnimationFrame(animateId);
			window.removeEventListener("resize", resize);
			if (ctn && gl.canvas.parentNode === ctn) ctn.removeChild(gl.canvas);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		};
	}, [amplitude]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: ctnDom,
		className: "aurora-container"
	}, void 0, false, {
		fileName: _jsxFileName$18,
		lineNumber: 194,
		columnNumber: 10
	}, this);
}
var _jsxFileName$17 = "/app/applet/src/components/IPhoneMockup.tsx";
/** Titanium iPhone frame with a Dynamic Island, wrapping a real app screenshot. */
var IPhoneMockup = ({ src, alt, className, priority }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	className: cn("iphone-frame", className),
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "iphone-btn iphone-btn-action",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$17,
			lineNumber: 13,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "iphone-btn iphone-btn-vol-up",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$17,
			lineNumber: 14,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "iphone-btn iphone-btn-vol-down",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$17,
			lineNumber: 15,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "iphone-btn iphone-btn-power",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$17,
			lineNumber: 16,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "iphone-screen",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src,
					alt,
					width: 540,
					height: 1168,
					loading: priority ? "eager" : "lazy",
					decoding: "async",
					...priority ? { fetchPriority: "high" } : {}
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 18,
					columnNumber: 7
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "iphone-island",
					"aria-hidden": "true"
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 27,
					columnNumber: 7
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "iphone-glare",
					"aria-hidden": "true"
				}, void 0, false, {
					fileName: _jsxFileName$17,
					lineNumber: 28,
					columnNumber: 7
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$17,
			lineNumber: 17,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName$17,
	lineNumber: 12,
	columnNumber: 3
}, void 0);
var appScreens = [
	{
		src: {
			version: 1,
			asset_id: "733a1e6d-3a35-4795-8a11-a7056e54400d",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/733a1e6d-3a35-4795-8a11-a7056e54400d/app-2.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/733a1e6d-3a35-4795-8a11-a7056e54400d/app-2.webp",
			original_filename: "app-2.webp",
			size: 36382,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:28Z"
		}.url,
		title: "Home",
		alt: "VeloRix home screen with daily missions, streaks and live match lobbies"
	},
	{
		src: {
			version: 1,
			asset_id: "3a0e5f0e-ed1e-48db-a3ca-34e4654d397e",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/3a0e5f0e-ed1e-48db-a3ca-34e4654d397e/app-3.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/3a0e5f0e-ed1e-48db-a3ca-34e4654d397e/app-3.webp",
			original_filename: "app-3.webp",
			size: 39748,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:31Z"
		}.url,
		title: "Match Lobby",
		alt: "Battle Royale scrim card with prize pool, per-kill reward and entry fee"
	},
	{
		src: {
			version: 1,
			asset_id: "b95362ef-ab52-4494-bcef-6b21c9ba44b1",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/b95362ef-ab52-4494-bcef-6b21c9ba44b1/app-4.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/b95362ef-ab52-4494-bcef-6b21c9ba44b1/app-4.webp",
			original_filename: "app-4.webp",
			size: 27902,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:33Z"
		}.url,
		title: "Match Details",
		alt: "Match details showing live lobby capacity and joined players"
	},
	{
		src: {
			version: 1,
			asset_id: "c7dcd65c-fdcb-456b-999a-50a8b601d143",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/c7dcd65c-fdcb-456b-999a-50a8b601d143/app-5.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/c7dcd65c-fdcb-456b-999a-50a8b601d143/app-5.webp",
			original_filename: "app-5.webp",
			size: 30390,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:36Z"
		}.url,
		title: "Prize Pool",
		alt: "Prize distribution chart and standing payouts for a match"
	},
	{
		src: {
			version: 1,
			asset_id: "3b1f6f76-7bc8-452a-a1af-a229e5886f83",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/3b1f6f76-7bc8-452a-a1af-a229e5886f83/app-6.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/3b1f6f76-7bc8-452a-a1af-a229e5886f83/app-6.webp",
			original_filename: "app-6.webp",
			size: 21168,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:39Z"
		}.url,
		title: "My Matches",
		alt: "My Matches screen listing upcoming enrolled tournaments"
	},
	{
		src: {
			version: 1,
			asset_id: "f85426c1-83c2-4872-a04d-0ba074a36fd4",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/f85426c1-83c2-4872-a04d-0ba074a36fd4/app-wallet.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/f85426c1-83c2-4872-a04d-0ba074a36fd4/app-wallet.webp",
			original_filename: "app-wallet.webp",
			size: 36520,
			content_type: "image/webp",
			created_at: "2026-11-02T02:53:50Z"
		}.url,
		title: "Wallet",
		alt: "VeloRix wallet with a copper-glow balance card, quick actions and instant UPI top-up amounts"
	},
	{
		src: {
			version: 1,
			asset_id: "79fc4851-737b-4976-9425-c56f8dbbc1a9",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/79fc4851-737b-4976-9425-c56f8dbbc1a9/app-8.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/79fc4851-737b-4976-9425-c56f8dbbc1a9/app-8.webp",
			original_filename: "app-8.webp",
			size: 34608,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:47Z"
		}.url,
		title: "Rewards",
		alt: "Token exchange and squad referral rewards"
	},
	{
		src: {
			version: 1,
			asset_id: "09fe36be-220e-42d2-8d6d-c1f323b4f177",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/09fe36be-220e-42d2-8d6d-c1f323b4f177/app-9.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/09fe36be-220e-42d2-8d6d-c1f323b4f177/app-9.webp",
			original_filename: "app-9.webp",
			size: 29880,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:52Z"
		}.url,
		title: "Profile",
		alt: "Profile screen with esports passport and level progress"
	},
	{
		src: {
			version: 1,
			asset_id: "f387dea5-130c-4ab2-b0e0-2b3c11710dee",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/f387dea5-130c-4ab2-b0e0-2b3c11710dee/app-10.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/f387dea5-130c-4ab2-b0e0-2b3c11710dee/app-10.webp",
			original_filename: "app-10.webp",
			size: 20164,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:56Z"
		}.url,
		title: "About",
		alt: "About screen with creator details and legal links"
	},
	{
		src: {
			version: 1,
			asset_id: "439568ec-f56c-43d9-83c7-f7dfe8876632",
			project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
			url: "/__l5e/assets-v1/439568ec-f56c-43d9-83c7-f7dfe8876632/app-1.webp",
			r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/439568ec-f56c-43d9-83c7-f7dfe8876632/app-1.webp",
			original_filename: "app-1.webp",
			size: 14296,
			content_type: "image/webp",
			created_at: "2026-10-29T14:42:26Z"
		}.url,
		title: "Launch",
		alt: "VeloRix splash screen with the tournaments crest"
	}
];
var _jsxFileName$16 = "/app/applet/src/components/HeroSection.tsx";
var stats = [
	{
		value: "4,24,000+",
		label: "Players"
	},
	{
		value: "4.6",
		label: "Rating"
	},
	{
		value: "100+",
		label: "Daily rooms"
	},
	{
		value: "15–30 min",
		label: "UPI payouts"
	}
];
var ease = [
	.22,
	1,
	.36,
	1
];
/** Spotlight stage hero (21st.dev "Illuminated Hero" + "Hero with Mockup") with layered scroll parallax. */
var HeroSection = () => {
	const navigate = useNavigate$1();
	const ref = (0, import_react.useRef)(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"]
	});
	const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
	const textFade = useTransform(scrollYProgress, [0, .6], [1, 0]);
	const phoneY = useTransform(scrollYProgress, [0, 1], [0, -90]);
	const rotateX = useTransform(scrollYProgress, [0, .5], [14, 0]);
	const sideY = useTransform(scrollYProgress, [0, 1], [30, -40]);
	const chipA = useTransform(scrollYProgress, [0, 1], [0, -160]);
	const chipB = useTransform(scrollYProgress, [0, 1], [0, -80]);
	const chipC = useTransform(scrollYProgress, [0, 1], [0, -220]);
	const beamY = useTransform(scrollYProgress, [0, 1], [0, 120]);
	const handleDownload = () => {
		playDownloadSound();
		navigate("/download");
	};
	const p = (v) => reduce ? void 0 : v;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		ref,
		id: "home",
		className: "relative z-10 overflow-hidden pt-24 pb-12 sm:pt-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-background" }, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 46,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute inset-0 opacity-50 pointer-events-none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Aurora, {
					colorStops: [
						"#ff1288",
						"#de4a63",
						"#e92042"
					],
					blend: 1,
					amplitude: 1,
					speed: 1.5
				}, void 0, false, {
					fileName: _jsxFileName$16,
					lineNumber: 48,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 47,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "vx-grid-bg absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]",
				"aria-hidden": "true"
			}, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 50,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
				style: { y: p(beamY) },
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 h-[720px]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-1/2 top-[-120px] h-[520px] w-[720px] max-w-[140vw] -translate-x-1/2 rounded-[50%] bg-primary/25 blur-[120px]" }, void 0, false, {
					fileName: _jsxFileName$16,
					lineNumber: 54,
					columnNumber: 9
				}, void 0)
			}, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 53,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" }, void 0, false, {
				fileName: _jsxFileName$16,
				lineNumber: 56,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "container relative z-10 mx-auto px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.a, {
						href: "#how-it-works",
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .6,
							ease
						},
						className: "group mx-auto flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-background/60 py-1 pl-1 pr-3 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-primary/60",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-primary px-2 py-0.5 font-semibold uppercase tracking-wider text-primary-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "relative flex h-1.5 w-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground opacity-75" }, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 68,
										columnNumber: 15
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-foreground" }, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 69,
										columnNumber: 15
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$16,
									lineNumber: 67,
									columnNumber: 13
								}, void 0), "Live"]
							}, void 0, true, {
								fileName: _jsxFileName$16,
								lineNumber: 66,
								columnNumber: 11
							}, void 0),
							"Rooms open daily across India",
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-3 w-3 transition-transform group-hover:translate-x-0.5" }, void 0, false, {
								fileName: _jsxFileName$16,
								lineNumber: 74,
								columnNumber: 11
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName$16,
						lineNumber: 59,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative mt-8 grid items-center gap-8 lg:mt-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
								style: {
									y: p(textY),
									opacity: p(textFade)
								},
								initial: {
									opacity: 0,
									x: -30
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									duration: .8,
									ease,
									delay: .1
								},
								className: "text-center lg:text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[0.65rem] uppercase tracking-[0.3em] text-primary",
										children: "01 / Play"
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 86,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
										className: "mt-3 font-display text-[3rem] leading-[0.9] tracking-[-0.02em] text-foreground sm:text-7xl xl:text-8xl",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "sr-only",
												children: "VeloRix: Free Fire and BGMI tournament app for India. "
											}, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 88,
												columnNumber: 15
											}, void 0),
											"Drop in.",
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("br", {}, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 90,
												columnNumber: 15
											}, void 0),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-muted-foreground/70",
												children: "Clutch up."
											}, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 91,
												columnNumber: 15
											}, void 0)
										]
									}, void 0, true, {
										fileName: _jsxFileName$16,
										lineNumber: 87,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mx-auto mt-4 max-w-xs text-sm leading-6 text-muted-foreground lg:ml-auto lg:mr-0",
										children: "Daily BGMI and Free Fire rooms. Real squads, real prize pools."
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 93,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName$16,
								lineNumber: 79,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative mx-auto w-56 sm:w-64 lg:w-72",
								style: { perspective: "1200px" },
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[90px]" }, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 99,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
										initial: {
											opacity: 0,
											y: 60
										},
										animate: {
											opacity: 1,
											y: 0
										},
										transition: {
											duration: 1,
											ease,
											delay: .3
										},
										style: reduce ? void 0 : {
											rotateX,
											y: phoneY,
											transformStyle: "preserve-3d"
										},
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
											src: appScreens[0].src,
											alt: appScreens[0].alt,
											priority: true
										}, void 0, false, {
											fileName: _jsxFileName$16,
											lineNumber: 106,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 100,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
										style: { y: p(chipA) },
										className: "pointer-events-none absolute -left-10 top-[18%] sm:-left-24",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HudCard, {
											icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Zap, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 109,
												columnNumber: 30
											}, void 0),
											title: "₹500 sent via UPI",
											meta: "42s ago"
										}, void 0, false, {
											fileName: _jsxFileName$16,
											lineNumber: 109,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 108,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
										style: { y: p(chipB) },
										className: "pointer-events-none absolute -right-8 bottom-[22%] sm:-right-24",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HudCard, {
											icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 112,
												columnNumber: 30
											}, void 0),
											title: "Result verified",
											meta: "Room ID checked"
										}, void 0, false, {
											fileName: _jsxFileName$16,
											lineNumber: 112,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 111,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
										style: { y: p(chipC) },
										className: "pointer-events-none absolute -right-28 top-[4%] hidden xl:block",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HudCard, {
											icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trophy, { className: "h-4 w-4 text-primary" }, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 115,
												columnNumber: 30
											}, void 0),
											title: "Squad lobby 92/100",
											meta: "Starts in 08:14"
										}, void 0, false, {
											fileName: _jsxFileName$16,
											lineNumber: 115,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 114,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName$16,
								lineNumber: 98,
								columnNumber: 11
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
								style: { y: p(sideY) },
								initial: {
									opacity: 0,
									x: 30
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									duration: .8,
									ease,
									delay: .2
								},
								className: "text-center lg:text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[0.65rem] uppercase tracking-[0.3em] text-primary",
										children: "02 / Win"
									}, void 0, false, {
										fileName: _jsxFileName$16,
										lineNumber: 126,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-3 font-display text-[3rem] leading-[0.9] tracking-[-0.02em] text-foreground sm:text-7xl xl:text-8xl",
										"aria-hidden": "true",
										children: ["Get paid", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-primary",
											children: "."
										}, void 0, false, {
											fileName: _jsxFileName$16,
											lineNumber: 128,
											columnNumber: 23
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName$16,
										lineNumber: 127,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mx-auto mt-4 max-w-xs text-sm leading-6 text-muted-foreground lg:mx-0",
										children: [
											"Skill-based cash prizes straight to UPI. Free on Android 7.0+, ",
											publicRelease.sizeLabel,
											"."
										]
									}, void 0, true, {
										fileName: _jsxFileName$16,
										lineNumber: 130,
										columnNumber: 13
									}, void 0),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-6 flex flex-row items-center justify-center gap-2.5 lg:justify-start",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
											variant: "hero",
											className: "h-11 rounded-full px-5 text-sm sm:h-12 sm:px-7",
											onClick: handleDownload,
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "h-4 w-4" }, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 135,
												columnNumber: 17
											}, void 0), " Download APK"]
										}, void 0, true, {
											fileName: _jsxFileName$16,
											lineNumber: 134,
											columnNumber: 15
										}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
											href: "#how-it-works",
											className: "group inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-background/40 px-5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-primary/60 sm:h-12",
											children: ["How it works", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" }, void 0, false, {
												fileName: _jsxFileName$16,
												lineNumber: 142,
												columnNumber: 17
											}, void 0)]
										}, void 0, true, {
											fileName: _jsxFileName$16,
											lineNumber: 137,
											columnNumber: 15
										}, void 0)]
									}, void 0, true, {
										fileName: _jsxFileName$16,
										lineNumber: 133,
										columnNumber: 13
									}, void 0)
								]
							}, void 0, true, {
								fileName: _jsxFileName$16,
								lineNumber: 119,
								columnNumber: 11
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName$16,
						lineNumber: 78,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
						className: "relative mx-auto mt-8 grid max-w-4xl grid-cols-2 overflow-hidden rounded-2xl border border-border bg-background/80 backdrop-blur-md sm:grid-cols-4",
						children: stats.map((s, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `px-4 py-4 sm:py-5 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} sm:border-l first:sm:border-l-0 border-border`,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
								className: "text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground",
								children: s.label
							}, void 0, false, {
								fileName: _jsxFileName$16,
								lineNumber: 153,
								columnNumber: 15
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
								className: "mt-1 font-display text-2xl text-foreground sm:text-3xl",
								children: s.value
							}, void 0, false, {
								fileName: _jsxFileName$16,
								lineNumber: 154,
								columnNumber: 15
							}, void 0)]
						}, s.label, true, {
							fileName: _jsxFileName$16,
							lineNumber: 152,
							columnNumber: 13
						}, void 0))
					}, void 0, false, {
						fileName: _jsxFileName$16,
						lineNumber: 150,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName$16,
				lineNumber: 58,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName$16,
		lineNumber: 45,
		columnNumber: 5
	}, void 0);
};
var HudCard = ({ icon, title, meta }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	className: "flex items-center gap-2.5 rounded-xl border border-border bg-background/75 px-3 py-2 text-left shadow-lg backdrop-blur-md",
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15",
		children: icon
	}, void 0, false, {
		fileName: _jsxFileName$16,
		lineNumber: 165,
		columnNumber: 5
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "block text-xs font-semibold text-foreground",
		children: title
	}, void 0, false, {
		fileName: _jsxFileName$16,
		lineNumber: 167,
		columnNumber: 7
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "block text-[0.65rem] text-muted-foreground",
		children: meta
	}, void 0, false, {
		fileName: _jsxFileName$16,
		lineNumber: 168,
		columnNumber: 7
	}, void 0)] }, void 0, true, {
		fileName: _jsxFileName$16,
		lineNumber: 166,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName$16,
	lineNumber: 164,
	columnNumber: 3
}, void 0);
var useScrollAnimation = (threshold = .2) => {
	const ref = (0, import_react.useRef)(null);
	return {
		ref,
		isInView: useInView(ref, {
			once: true,
			amount: threshold
		})
	};
};
var _jsxFileName$15 = "/app/applet/src/components/reactbits/GradualBlur.tsx";
var DEFAULT_CONFIG = {
	position: "bottom",
	strength: 2,
	height: "6rem",
	divCount: 5,
	exponential: false,
	zIndex: 1e3,
	animated: false,
	duration: "0.3s",
	easing: "ease-out",
	opacity: 1,
	curve: "linear",
	responsive: false,
	target: "parent",
	className: "",
	style: {}
};
var PRESETS = {
	top: {
		position: "top",
		height: "6rem"
	},
	bottom: {
		position: "bottom",
		height: "6rem"
	},
	left: {
		position: "left",
		height: "6rem"
	},
	right: {
		position: "right",
		height: "6rem"
	},
	subtle: {
		height: "4rem",
		strength: 1,
		opacity: .8,
		divCount: 3
	},
	intense: {
		height: "10rem",
		strength: 4,
		divCount: 8,
		exponential: true
	},
	smooth: {
		height: "8rem",
		curve: "bezier",
		divCount: 10
	},
	sharp: {
		height: "5rem",
		curve: "linear",
		divCount: 4
	},
	header: {
		position: "top",
		height: "8rem",
		curve: "ease-out"
	},
	footer: {
		position: "bottom",
		height: "8rem",
		curve: "ease-out"
	},
	sidebar: {
		position: "left",
		height: "6rem",
		strength: 2.5
	},
	"page-header": {
		position: "top",
		height: "10rem",
		target: "page",
		strength: 3
	},
	"page-footer": {
		position: "bottom",
		height: "10rem",
		target: "page",
		strength: 3
	}
};
var CURVE_FUNCTIONS = {
	linear: (p) => p,
	bezier: (p) => p * p * (3 - 2 * p),
	"ease-in": (p) => p * p,
	"ease-out": (p) => 1 - Math.pow(1 - p, 2),
	"ease-in-out": (p) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
};
var mergeConfigs = (...configs) => configs.reduce((acc, c) => ({
	...acc,
	...c
}), {});
var getGradientDirection = (position) => ({
	top: "to top",
	bottom: "to bottom",
	left: "to left",
	right: "to right"
})[position] || "to bottom";
var useIntersectionObserver = (ref, shouldObserve = false) => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(!shouldObserve);
	(0, import_react.useEffect)(() => {
		if (!shouldObserve || !ref.current) return void 0;
		const observer = new IntersectionObserver(([entry]) => setIsVisible(!!entry?.isIntersecting), { threshold: .1 });
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, [ref, shouldObserve]);
	return isVisible;
};
function GradualBlur(props) {
	const containerRef = (0, import_react.useRef)(null);
	const [isHovered, setIsHovered] = (0, import_react.useState)(false);
	const config = (0, import_react.useMemo)(() => {
		return mergeConfigs(DEFAULT_CONFIG, props.preset && PRESETS[props.preset] ? PRESETS[props.preset] : {}, props);
	}, [props]);
	const isVisible = useIntersectionObserver(containerRef, config.animated === "scroll");
	const blurDivs = (0, import_react.useMemo)(() => {
		const divs = [];
		const increment = 100 / config.divCount;
		const currentStrength = isHovered && config.hoverIntensity ? config.strength * config.hoverIntensity : config.strength;
		const curveFunc = CURVE_FUNCTIONS[config.curve] || CURVE_FUNCTIONS.linear;
		for (let i = 1; i <= config.divCount; i++) {
			let progress = i / config.divCount;
			progress = curveFunc(progress);
			let blurValue;
			if (config.exponential) blurValue = Math.pow(2, progress * 4) * .0625 * currentStrength;
			else blurValue = .0625 * (progress * config.divCount + 1) * currentStrength;
			const p1 = Math.round((increment * i - increment) * 10) / 10;
			const p2 = Math.round(increment * i * 10) / 10;
			const p3 = Math.round((increment * i + increment) * 10) / 10;
			const p4 = Math.round((increment * i + increment * 2) * 10) / 10;
			let gradient = `transparent ${p1}%, black ${p2}%`;
			if (p3 <= 100) gradient += `, black ${p3}%`;
			if (p4 <= 100) gradient += `, transparent ${p4}%`;
			const direction = getGradientDirection(config.position);
			const divStyle = {
				position: "absolute",
				inset: 0,
				maskImage: `linear-gradient(${direction}, ${gradient})`,
				WebkitMaskImage: `linear-gradient(${direction}, ${gradient})`,
				backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
				WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
				opacity: config.opacity,
				transition: config.animated && config.animated !== "scroll" ? `backdrop-filter ${config.duration} ${config.easing}` : void 0
			};
			divs.push(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: divStyle }, i, false, {
				fileName: _jsxFileName$15,
				lineNumber: 113,
				columnNumber: 17
			}, this));
		}
		return divs;
	}, [config, isHovered]);
	const containerStyle = (0, import_react.useMemo)(() => {
		const isVertical = ["top", "bottom"].includes(config.position);
		const isHorizontal = ["left", "right"].includes(config.position);
		const isPageTarget = config.target === "page";
		const baseStyle = {
			position: isPageTarget ? "fixed" : "absolute",
			pointerEvents: config.hoverIntensity ? "auto" : "none",
			opacity: isVisible ? 1 : 0,
			transition: config.animated ? `opacity ${config.duration} ${config.easing}` : void 0,
			zIndex: isPageTarget ? config.zIndex + 100 : config.zIndex,
			...config.style
		};
		if (isVertical) {
			baseStyle.height = config.height;
			baseStyle.width = config.width || "100%";
			baseStyle[config.position] = 0;
			baseStyle.left = 0;
			baseStyle.right = 0;
		} else if (isHorizontal) {
			baseStyle.width = config.width || config.height;
			baseStyle.height = "100%";
			baseStyle[config.position] = 0;
			baseStyle.top = 0;
			baseStyle.bottom = 0;
		}
		return baseStyle;
	}, [config, isVisible]);
	const { hoverIntensity, animated, onAnimationComplete, duration } = config;
	(0, import_react.useEffect)(() => {
		if (!isVisible || animated !== "scroll" || !onAnimationComplete) return void 0;
		const ms = parseFloat(duration) * 1e3;
		const t = setTimeout(() => onAnimationComplete(), ms);
		return () => clearTimeout(t);
	}, [
		isVisible,
		animated,
		onAnimationComplete,
		duration
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: containerRef,
		className: `gradual-blur gradual-blur-${config.target} ${config.className}`,
		style: containerStyle,
		onMouseEnter: hoverIntensity ? () => setIsHovered(true) : void 0,
		onMouseLeave: hoverIntensity ? () => setIsHovered(false) : void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "gradual-blur-inner",
			children: blurDivs
		}, void 0, false, {
			fileName: _jsxFileName$15,
			lineNumber: 163,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$15,
		lineNumber: 156,
		columnNumber: 5
	}, this);
}
var GradualBlurMemo = import_react.memo(GradualBlur);
GradualBlurMemo.displayName = "GradualBlur";
GradualBlurMemo.PRESETS = PRESETS;
GradualBlurMemo.CURVE_FUNCTIONS = CURVE_FUNCTIONS;
var _jsxFileName$14 = "/app/applet/src/components/AppGallerySection.tsx";
var galleryImages = appScreens;
var features = [
	{
		title: "Live Tournaments",
		desc: "Join real-time competitions"
	},
	{
		title: "Leaderboards",
		desc: "Track your ranking"
	},
	{
		title: "Rewards",
		desc: "Win exciting prizes"
	},
	{
		title: "Community",
		desc: "Connect with gamers"
	}
];
var AppGallerySection = () => {
	const [currentSlide, setCurrentSlide] = (0, import_react.useState)(0);
	const [direction, setDirection] = (0, import_react.useState)(0);
	const [allowAutoplay, setAllowAutoplay] = (0, import_react.useState)(false);
	const shouldReduceMotion = useReducedMotion();
	const { ref, isInView } = useScrollAnimation(.1);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const mediaQuery = window.matchMedia("(min-width: 768px)");
		const syncAutoplay = () => {
			setAllowAutoplay(mediaQuery.matches && !document.hidden);
		};
		syncAutoplay();
		document.addEventListener("visibilitychange", syncAutoplay);
		if (typeof mediaQuery.addEventListener === "function") mediaQuery.addEventListener("change", syncAutoplay);
		else mediaQuery.addListener(syncAutoplay);
		return () => {
			document.removeEventListener("visibilitychange", syncAutoplay);
			if (typeof mediaQuery.removeEventListener === "function") mediaQuery.removeEventListener("change", syncAutoplay);
			else mediaQuery.removeListener(syncAutoplay);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!allowAutoplay || shouldReduceMotion || !isInView) return;
		const interval = window.setInterval(() => {
			setDirection(1);
			setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
		}, 5500);
		return () => window.clearInterval(interval);
	}, [
		allowAutoplay,
		isInView,
		shouldReduceMotion
	]);
	const slideVariants = {
		enter: (slideDirection) => ({
			x: shouldReduceMotion ? 0 : slideDirection > 0 ? 180 : -180,
			opacity: 0,
			scale: shouldReduceMotion ? 1 : .97
		}),
		center: {
			zIndex: 1,
			x: 0,
			opacity: 1,
			scale: 1
		},
		exit: (slideDirection) => ({
			zIndex: 0,
			x: shouldReduceMotion ? 0 : slideDirection < 0 ? 180 : -180,
			opacity: 0,
			scale: shouldReduceMotion ? 1 : .97
		})
	};
	const navigate = (0, import_react.useCallback)((dir) => {
		playSound("/sounds/external-link.mp3", .2);
		setDirection(dir);
		setCurrentSlide((prev) => {
			const next = prev + dir;
			return next < 0 ? galleryImages.length - 1 : next % galleryImages.length;
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "relative py-24 overflow-x-hidden overflow-y-visible",
		ref,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-background" }, void 0, false, {
				fileName: _jsxFileName$14,
				lineNumber: 97,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-mesh-gradient opacity-30" }, void 0, false, {
				fileName: _jsxFileName$14,
				lineNumber: 98,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "section-top-blur absolute inset-x-0 -top-20 h-40 pointer-events-none sm:-top-24 sm:h-48",
				"aria-hidden": "true"
			}, void 0, false, {
				fileName: _jsxFileName$14,
				lineNumber: 99,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "container mx-auto px-4 relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						className: "text-center mb-12",
						initial: {
							opacity: 0,
							y: 40
						},
						animate: isInView ? {
							opacity: 1,
							y: 0
						} : {},
						transition: { duration: .6 },
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-3xl sm:text-4xl lg:text-5xl font-bold mb-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-foreground",
								children: "App "
							}, void 0, false, {
								fileName: _jsxFileName$14,
								lineNumber: 109,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Gallery" }, void 0, false, {
								fileName: _jsxFileName$14,
								lineNumber: 110,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$14,
							lineNumber: 108,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-muted-foreground text-lg max-w-2xl mx-auto",
							children: "Step inside the tournament command center—from discovery to rewards."
						}, void 0, false, {
							fileName: _jsxFileName$14,
							lineNumber: 112,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$14,
						lineNumber: 102,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						className: "relative mb-12",
						initial: {
							opacity: 0,
							scale: .9
						},
						animate: isInView ? {
							opacity: 1,
							scale: 1
						} : {},
						transition: {
							duration: .6,
							delay: .2
						},
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative h-[60vh] max-h-[600px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => navigate(-1),
									className: "glass group absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									"aria-label": "Show previous app screen",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronLeft, { className: "w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" }, void 0, false, {
										fileName: _jsxFileName$14,
										lineNumber: 130,
										columnNumber: 13
									}, void 0)
								}, void 0, false, {
									fileName: _jsxFileName$14,
									lineNumber: 124,
									columnNumber: 11
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => navigate(1),
									className: "glass group absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
									"aria-label": "Show next app screen",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronRight, { className: "w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" }, void 0, false, {
										fileName: _jsxFileName$14,
										lineNumber: 138,
										columnNumber: 13
									}, void 0)
								}, void 0, false, {
									fileName: _jsxFileName$14,
									lineNumber: 132,
									columnNumber: 11
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "relative flex h-full items-center justify-center overflow-hidden rounded-2xl",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" }, void 0, false, {
										fileName: _jsxFileName$14,
										lineNumber: 142,
										columnNumber: 13
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatePresence, {
										initial: false,
										custom: direction,
										mode: "wait",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
											custom: direction,
											variants: slideVariants,
											initial: "enter",
											animate: "center",
											exit: "exit",
											transition: shouldReduceMotion ? { duration: .18 } : {
												x: {
													type: "spring",
													stiffness: 220,
													damping: 30
												},
												opacity: { duration: .18 },
												scale: { duration: .18 }
											},
											className: "absolute inset-0 flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "relative flex items-center justify-center gap-6 lg:gap-10",
												children: [
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
														src: galleryImages[(currentSlide - 1 + galleryImages.length) % galleryImages.length].src,
														alt: "",
														className: "gallery-phone-side hidden h-[42vh] max-h-[440px] w-auto md:block"
													}, void 0, false, {
														fileName: _jsxFileName$14,
														lineNumber: 164,
														columnNumber: 19
													}, void 0),
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
														className: "relative",
														children: [
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
																className: "absolute -inset-10 rounded-full bg-primary/25 blur-3xl",
																"aria-hidden": "true"
															}, void 0, false, {
																fileName: _jsxFileName$14,
																lineNumber: 170,
																columnNumber: 21
															}, void 0),
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
																src: galleryImages[currentSlide].src,
																alt: galleryImages[currentSlide].alt,
																className: "relative h-[54vh] max-h-[560px] w-auto"
															}, void 0, false, {
																fileName: _jsxFileName$14,
																lineNumber: 171,
																columnNumber: 21
															}, void 0),
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
																className: "absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground",
																children: [
																	String(currentSlide + 1).padStart(2, "0"),
																	" / ",
																	galleryImages[currentSlide].title
																]
															}, void 0, true, {
																fileName: _jsxFileName$14,
																lineNumber: 176,
																columnNumber: 21
															}, void 0)
														]
													}, void 0, true, {
														fileName: _jsxFileName$14,
														lineNumber: 169,
														columnNumber: 19
													}, void 0),
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
														src: galleryImages[(currentSlide + 1) % galleryImages.length].src,
														alt: "",
														className: "gallery-phone-side hidden h-[42vh] max-h-[440px] w-auto md:block"
													}, void 0, false, {
														fileName: _jsxFileName$14,
														lineNumber: 180,
														columnNumber: 19
													}, void 0)
												]
											}, void 0, true, {
												fileName: _jsxFileName$14,
												lineNumber: 163,
												columnNumber: 17
											}, void 0)
										}, currentSlide, false, {
											fileName: _jsxFileName$14,
											lineNumber: 145,
											columnNumber: 15
										}, void 0)
									}, void 0, false, {
										fileName: _jsxFileName$14,
										lineNumber: 144,
										columnNumber: 13
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$14,
									lineNumber: 141,
									columnNumber: 11
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName$14,
							lineNumber: 123,
							columnNumber: 11
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-12 flex flex-wrap justify-center gap-x-1 gap-y-0",
							children: galleryImages.map((_, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => {
									playSound("/sounds/external-link.mp3", .15);
									setDirection(index > currentSlide ? 1 : -1);
									setCurrentSlide(index);
								},
								className: "flex min-h-11 min-w-11 items-center justify-center rounded-full p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
								"aria-label": `Go to slide ${index + 1}`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `block h-2 rounded-full transition-all duration-300 ${currentSlide === index ? "w-8 bg-primary shadow-neon" : "w-2 bg-muted-foreground/30"}` }, void 0, false, {
									fileName: _jsxFileName$14,
									lineNumber: 204,
									columnNumber: 17
								}, void 0)
							}, index, false, {
								fileName: _jsxFileName$14,
								lineNumber: 193,
								columnNumber: 15
							}, void 0))
						}, void 0, false, {
							fileName: _jsxFileName$14,
							lineNumber: 191,
							columnNumber: 11
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$14,
						lineNumber: 117,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
						className: "grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6",
						initial: { opacity: 0 },
						animate: isInView ? { opacity: 1 } : {},
						transition: {
							staggerChildren: .09,
							delayChildren: .3
						},
						children: features.map((feature, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							initial: {
								opacity: 0,
								y: 28,
								rotateX: -10
							},
							animate: isInView ? {
								opacity: 1,
								y: 0,
								rotateX: 0
							} : {},
							transition: {
								type: "spring",
								stiffness: 150,
								damping: 20,
								delay: index * .07
							},
							whileHover: shouldReduceMotion ? void 0 : {
								y: -6,
								scale: 1.01
							},
							className: "group min-w-0",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "glass flex min-h-36 flex-col items-center justify-center rounded-xl px-3 py-5 text-center transition-all duration-300 hover:border-primary/40 hover:shadow-soft sm:min-h-0 sm:p-5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: "w-full break-words text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base",
									children: feature.title
								}, void 0, false, {
									fileName: _jsxFileName$14,
									lineNumber: 226,
									columnNumber: 17
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2 w-full break-words text-xs leading-5 text-muted-foreground sm:text-sm",
									children: feature.desc
								}, void 0, false, {
									fileName: _jsxFileName$14,
									lineNumber: 229,
									columnNumber: 17
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName$14,
								lineNumber: 225,
								columnNumber: 15
							}, void 0)
						}, index, false, {
							fileName: _jsxFileName$14,
							lineNumber: 217,
							columnNumber: 13
						}, void 0))
					}, void 0, false, {
						fileName: _jsxFileName$14,
						lineNumber: 210,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName$14,
				lineNumber: 101,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GradualBlurMemo, {
				target: "parent",
				position: "bottom",
				height: "5rem",
				strength: 1.5,
				divCount: 4,
				opacity: .85
			}, void 0, false, {
				fileName: _jsxFileName$14,
				lineNumber: 235,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName$14,
		lineNumber: 96,
		columnNumber: 5
	}, void 0);
};
var google_play_default = "/assets/google-play-DgCr-cGc.png";
var app_store_default = "/assets/app-store-DgfX5INu.png";
var _jsxFileName$13 = "/app/applet/src/components/SocialProofBadges.tsx";
var badges = [
	{
		label: "Trustpilot",
		rating: "4.5",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M12 1L15.09 7.26L22 8.27L17 13.14L18.18 20.02L12 16.77L5.82 20.02L7 13.14L2 8.27L8.91 7.26L12 1Z",
				fill: "#00B67A"
			}, void 0, false, {
				fileName: _jsxFileName$13,
				lineNumber: 13,
				columnNumber: 9
			}, void 0)
		}, void 0, false, {
			fileName: _jsxFileName$13,
			lineNumber: 12,
			columnNumber: 7
		}, void 0),
		stars: 4.5,
		starColor: "#00B67A",
		href: "https://www.trustpilot.com/review/velorix-esports.tech"
	},
	{
		label: "Google Play",
		rating: "4.6",
		iconImg: google_play_default,
		stars: 4.6,
		starColor: "#EA4335"
	},
	{
		label: "App Store",
		rating: "iOS Coming Soon",
		iconImg: app_store_default,
		comingSoon: true
	}
];
var Stars$1 = ({ count, color }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	className: "flex gap-[2px]",
	children: [
		1,
		2,
		3,
		4,
		5
	].map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		width: "12",
		height: "12",
		viewBox: "0 0 12 12",
		fill: "none",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			d: "M6 0.5L7.545 3.63L11 4.135L8.5 6.57L9.09 10L6 8.38L2.91 10L3.5 6.57L1 4.135L4.455 3.63L6 0.5Z",
			fill: i <= Math.floor(count) ? color : "hsl(0 0% 25%)",
			opacity: i <= count ? 1 : .3
		}, void 0, false, {
			fileName: _jsxFileName$13,
			lineNumber: 39,
			columnNumber: 9
		}, void 0)
	}, i, false, {
		fileName: _jsxFileName$13,
		lineNumber: 38,
		columnNumber: 7
	}, void 0))
}, void 0, false, {
	fileName: _jsxFileName$13,
	lineNumber: 36,
	columnNumber: 3
}, void 0);
var SocialProofBadges = () => {
	const trustpilotWidgetRef = (0, import_react.useRef)(null);
	const [widgetMounted, setWidgetMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setWidgetMounted(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!widgetMounted) return;
		if (/bot|crawler|spider|Google-InspectionTool|Lighthouse/i.test(navigator.userAgent)) return;
		let attempts = 0;
		const loadTrustpilotWidget = () => {
			const trustpilot = window.Trustpilot;
			if (trustpilot?.loadFromElement && trustpilotWidgetRef.current) {
				trustpilot.loadFromElement(trustpilotWidgetRef.current, true);
				return true;
			}
			return false;
		};
		if (loadTrustpilotWidget()) return;
		const interval = window.setInterval(() => {
			attempts += 1;
			if (loadTrustpilotWidget() || attempts >= 20) window.clearInterval(interval);
		}, 500);
		return () => window.clearInterval(interval);
	}, [widgetMounted]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "py-8",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center justify-center gap-6 md:gap-10 flex-wrap",
					children: badges.map((b, i) => {
						const inner = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
							className: "flex items-center gap-2 group",
							initial: {
								opacity: 0,
								y: 6
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: { once: true },
							transition: {
								delay: i * .07,
								duration: .4
							},
							children: [
								b.icon ? b.icon : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: b.iconImg,
									alt: b.label,
									className: "w-[18px] h-[18px] object-contain"
								}, void 0, false, {
									fileName: _jsxFileName$13,
									lineNumber: 104,
									columnNumber: 19
								}, void 0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-[13px] font-medium text-foreground/70 group-hover:text-foreground transition-colors",
									children: b.label
								}, void 0, false, {
									fileName: _jsxFileName$13,
									lineNumber: 106,
									columnNumber: 17
								}, void 0),
								b.comingSoon ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "rounded-full border border-border/60 px-2 py-0.5 text-[11px] font-semibold text-foreground/80",
									children: b.rating
								}, void 0, false, {
									fileName: _jsxFileName$13,
									lineNumber: 110,
									columnNumber: 19
								}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stars$1, {
									count: b.stars ?? 0,
									color: b.starColor ?? ""
								}, void 0, false, {
									fileName: _jsxFileName$13,
									lineNumber: 115,
									columnNumber: 21
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-[13px] font-semibold text-foreground/90",
									children: b.rating
								}, void 0, false, {
									fileName: _jsxFileName$13,
									lineNumber: 116,
									columnNumber: 21
								}, void 0)] }, void 0, true, {
									fileName: _jsxFileName$13,
									lineNumber: 114,
									columnNumber: 19
								}, void 0)
							]
						}, void 0, true, {
							fileName: _jsxFileName$13,
							lineNumber: 96,
							columnNumber: 15
						}, void 0);
						return b.href ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: b.href,
							target: "_blank",
							rel: "noopener noreferrer",
							children: inner
						}, b.label, false, {
							fileName: _jsxFileName$13,
							lineNumber: 123,
							columnNumber: 15
						}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: inner }, b.label, false, {
							fileName: _jsxFileName$13,
							lineNumber: 127,
							columnNumber: 15
						}, void 0);
					})
				}, void 0, false, {
					fileName: _jsxFileName$13,
					lineNumber: 93,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
					className: "mx-auto mt-5 max-w-md",
					initial: {
						opacity: 0,
						y: 10
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					transition: {
						delay: .18,
						duration: .45
					},
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "glass-strong rounded-2xl border border-border/60 px-4 py-4 text-center shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mb-3 text-sm text-muted-foreground",
							children: ["Enjoying VeloRix? ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-foreground",
								children: "Drop a quick review on Trustpilot."
							}, void 0, false, {
								fileName: _jsxFileName$13,
								lineNumber: 141,
								columnNumber: 33
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$13,
							lineNumber: 140,
							columnNumber: 13
						}, void 0), widgetMounted ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							ref: trustpilotWidgetRef,
							className: "trustpilot-widget",
							"data-locale": "en-US",
							"data-template-id": "56278e9abfbbba0bdcd568bc",
							"data-businessunit-id": "69ab097b6d848fc9d60bf128",
							"data-style-height": "52px",
							"data-style-width": "100%",
							"data-token": "a7c54dba-c0d0-4d6f-8444-56d348f63941"
						}, void 0, false, {
							fileName: _jsxFileName$13,
							lineNumber: 145,
							columnNumber: 15
						}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "h-[52px]",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$13,
							lineNumber: 156,
							columnNumber: 15
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$13,
						lineNumber: 139,
						columnNumber: 11
					}, void 0)
				}, void 0, false, {
					fileName: _jsxFileName$13,
					lineNumber: 132,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.p, {
					className: "text-center text-[13px] text-muted-foreground mt-4",
					initial: { opacity: 0 },
					whileInView: { opacity: 1 },
					viewport: { once: true },
					transition: {
						delay: .3,
						duration: .5
					},
					children: [
						"Trusted by ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-foreground font-semibold",
							children: "4,24,000+"
						}, void 0, false, {
							fileName: _jsxFileName$13,
							lineNumber: 169,
							columnNumber: 22
						}, void 0),
						" players across India"
					]
				}, void 0, true, {
					fileName: _jsxFileName$13,
					lineNumber: 162,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$13,
			lineNumber: 92,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$13,
		lineNumber: 91,
		columnNumber: 5
	}, void 0);
};
var google_default = "/assets/google-BrmIkf0w.png";
var esl_default = "/assets/esl-Y0nn4btW.png";
var riot_default = "/assets/riot-DMjUBKFP.png";
var garena_default = "/assets/garena-gvw2d1q6.png";
var qualcomm_default = "/assets/qualcomm-D3tZSklK.png";
var rockstar_default = "/assets/rockstar-DhP3WuMP.png";
var cognosphere_default = "/assets/cognosphere-D4hsc6XO.png";
var kuro_games_default = "/assets/kuro-games-C8vX0IBy.svg";
var krafton_default = "/assets/krafton-DDIWdCT-.png";
var resident_evil_default = "/assets/resident-evil-C7q_syHV.png";
var _jsxFileName$12 = "/app/applet/src/components/PartnersRow.tsx";
var partners = [
	{
		name: "Krafton (BGMI)",
		logo: krafton_default,
		invert: false
	},
	{
		name: "Garena (Free Fire)",
		logo: garena_default,
		invert: false
	},
	{
		name: "Google",
		logo: google_default,
		invert: false
	},
	{
		name: "ESL Gaming",
		logo: esl_default,
		invert: false
	},
	{
		name: "Riot Games",
		logo: riot_default,
		invert: false
	},
	{
		name: "Qualcomm",
		logo: qualcomm_default,
		invert: false
	},
	{
		name: "Rockstar Games",
		logo: rockstar_default,
		invert: false
	},
	{
		name: "CognoSphere",
		logo: cognosphere_default,
		invert: false
	},
	{
		name: "Kuro Games",
		logo: kuro_games_default,
		invert: true
	},
	{
		name: "Resident Evil",
		logo: resident_evil_default,
		invert: true
	}
];
var PartnersRow = () => {
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [activePartner, setActivePartner] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setHydrated(true);
	}, []);
	const visiblePartners = hydrated ? [...partners, ...partners] : partners;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.section, {
		className: "py-8 border-t border-border/10 overflow-hidden",
		initial: {
			opacity: 0,
			y: 20
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: { once: true },
		transition: { duration: .5 },
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.p, {
				className: "text-center text-[11px] text-muted-foreground/40 uppercase tracking-[0.2em] mb-5 font-medium",
				initial: { opacity: 0 },
				whileInView: { opacity: 1 },
				viewport: { once: true },
				transition: {
					delay: .2,
					duration: .4
				},
				children: "Supported Games & Platforms"
			}, void 0, false, {
				fileName: _jsxFileName$12,
				lineNumber: 46,
				columnNumber: 9
			}, void 0)
		}, void 0, false, {
			fileName: _jsxFileName$12,
			lineNumber: 45,
			columnNumber: 7
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10" }, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 58,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10" }, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 59,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "marquee-track",
					children: visiblePartners.map((p, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						"aria-label": `Highlight ${p.name}`,
						"aria-pressed": activePartner === p.name,
						onClick: () => setActivePartner((current) => current === p.name ? null : p.name),
						className: "group inline-flex h-14 shrink-0 items-center justify-center px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							src: p.logo,
							alt: p.name,
							className: `h-8 w-auto shrink-0 object-contain transition-all duration-300 md:h-10 ${activePartner === p.name ? "opacity-80 grayscale-0" : "opacity-30 grayscale group-hover:opacity-70 group-hover:grayscale-0"} ${p.invert ? "invert brightness-200" : ""}`,
							loading: "lazy"
						}, void 0, false, {
							fileName: _jsxFileName$12,
							lineNumber: 70,
							columnNumber: 15
						}, void 0)
					}, `${p.name}-${i}`, false, {
						fileName: _jsxFileName$12,
						lineNumber: 62,
						columnNumber: 13
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$12,
					lineNumber: 60,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$12,
			lineNumber: 57,
			columnNumber: 7
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$12,
		lineNumber: 38,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$11 = "/app/applet/src/components/HowItWorksSection.tsx";
var steps = [
	{
		icon: Download,
		title: "Grab the APK",
		description: "Free 30.16 MB download for Android 7.0+, straight from the official site.",
		meta: "30.16 MB"
	},
	{
		icon: Smartphone,
		title: "Install and open",
		description: "Allow installs from this source, tap install, and you're in. No extra setup screens.",
		meta: "Under a minute"
	},
	{
		icon: UserPlus,
		title: "Make your account",
		description: "Pick a name and username. Paid tournaments are for players 18 and up.",
		meta: "18+ for paid rooms"
	},
	{
		icon: Gamepad2,
		title: "Join a room",
		description: "Register for a BGMI or Free Fire daily room, get the room ID in the app, and play for cash.",
		meta: "BGMI · Free Fire"
	}
];
var HowItWorksSection = () => {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "how-it-works",
		className: "relative overflow-hidden bg-background py-24 md:py-32",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "lg:sticky lg:top-28 lg:self-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-4xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-5xl lg:text-6xl",
							children: "How it works"
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 39,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-6 max-w-md text-lg text-muted-foreground",
							children: "Four steps from download to your first match. Most players are in a room within five minutes."
						}, void 0, false, {
							fileName: _jsxFileName$11,
							lineNumber: 42,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/download",
							className: "mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "h-5 w-5" }, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 49,
								columnNumber: 15
							}, void 0), "Download VeloRix"]
						}, void 0, true, {
							fileName: _jsxFileName$11,
							lineNumber: 45,
							columnNumber: 13
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$11,
					lineNumber: 38,
					columnNumber: 11
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
					className: "relative",
					children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.li, {
						className: "group relative grid grid-cols-[3.5rem_1fr] gap-5 pb-10 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-8",
						initial: reduce ? false : {
							opacity: 0,
							y: 24
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .5,
							delay: i * .08,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						children: [
							i < steps.length - 1 && /* @__PURE__ */ (void 0)("span", {
								"aria-hidden": "true",
								className: "absolute left-[1.75rem] top-16 bottom-2 w-0.5 bg-primary/20 sm:left-[2.25rem] sm:top-20"
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 65,
								columnNumber: 19
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:h-[4.5rem] sm:w-[4.5rem]",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(s.icon, { className: "h-6 w-6 sm:h-7 sm:w-7" }, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 71,
									columnNumber: 19
								}, void 0)
							}, void 0, false, {
								fileName: _jsxFileName$11,
								lineNumber: 70,
								columnNumber: 17
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "rounded-3xl bg-card/60 p-6 transition-colors duration-300 group-hover:bg-card sm:p-7",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
										className: "text-xl font-bold text-foreground sm:text-2xl",
										children: s.title
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 75,
										columnNumber: 21
									}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-sm font-medium text-primary",
										children: s.meta
									}, void 0, false, {
										fileName: _jsxFileName$11,
										lineNumber: 76,
										columnNumber: 21
									}, void 0)]
								}, void 0, true, {
									fileName: _jsxFileName$11,
									lineNumber: 74,
									columnNumber: 19
								}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-base leading-relaxed text-muted-foreground",
									children: s.description
								}, void 0, false, {
									fileName: _jsxFileName$11,
									lineNumber: 78,
									columnNumber: 19
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName$11,
								lineNumber: 73,
								columnNumber: 17
							}, void 0)
						]
					}, s.title, true, {
						fileName: _jsxFileName$11,
						lineNumber: 56,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$11,
					lineNumber: 54,
					columnNumber: 11
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName$11,
				lineNumber: 37,
				columnNumber: 9
			}, void 0)
		}, void 0, false, {
			fileName: _jsxFileName$11,
			lineNumber: 36,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$11,
		lineNumber: 35,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$10 = "/app/applet/src/components/FeaturesSection.tsx";
var reveal = {
	initial: {
		opacity: 0,
		y: 30
	},
	whileInView: {
		opacity: 1,
		y: 0
	},
	viewport: {
		once: true,
		margin: "-60px"
	},
	transition: {
		duration: .6,
		ease: [
			.22,
			1,
			.36,
			1
		]
	}
};
/** Bento grid layout, inspired by 21st.dev bento feature components. */
var FeaturesSection = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
	id: "features",
	className: "relative py-24",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "container mx-auto px-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto mb-14 max-w-3xl text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "vx-eyebrow",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "vx-dot" }, void 0, false, {
						fileName: _jsxFileName$10,
						lineNumber: 18,
						columnNumber: 38
					}, void 0), " Why VeloRix"]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 18,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "mt-5 font-display text-4xl leading-tight text-foreground sm:text-6xl",
					children: "Built for grinders, not for show."
				}, void 0, false, {
					fileName: _jsxFileName$10,
					lineNumber: 19,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-4 text-muted-foreground sm:text-lg",
					children: "VeloRix is a skill-based BGMI tournament app for India with fair-play checks, budget-phone support, and fast UPI payouts."
				}, void 0, false, {
					fileName: _jsxFileName$10,
					lineNumber: 22,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$10,
			lineNumber: 17,
			columnNumber: 7
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid gap-4 md:grid-cols-6 md:grid-rows-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
					...reveal,
					className: "vx-panel p-7 md:col-span-4 md:row-span-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shield, { className: "h-8 w-8 text-primary" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 29,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "mt-6 text-2xl font-semibold text-foreground",
							children: "Fair Play"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 30,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 max-w-md text-muted-foreground",
							children: "Server-side room ID validation, emulator bans, and manual screenshot verification to ensure clean competitive integrity."
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 31,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-6 flex flex-wrap gap-2",
							children: [
								"Room ID checks",
								"Emulator bans",
								"Screenshot review"
							].map((t) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "rounded-full border border-border px-3 py-1 text-xs text-muted-foreground",
								children: t
							}, t, false, {
								fileName: _jsxFileName$10,
								lineNumber: 36,
								columnNumber: 15
							}, void 0))
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 34,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 28,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
					...reveal,
					transition: {
						...reveal.transition,
						delay: .08
					},
					className: "vx-panel flex flex-col justify-between p-7 md:col-span-2 md:row-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Award, { className: "h-8 w-8 text-primary" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 43,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "mt-6 text-2xl font-semibold text-foreground",
							children: "Quick Payouts"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 44,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-muted-foreground",
							children: "UPI instant payout: verified winnings are sent to your UPI or bank account within 15–30 minutes after results."
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 45,
							columnNumber: 13
						}, void 0)
					] }, void 0, true, {
						fileName: _jsxFileName$10,
						lineNumber: 42,
						columnNumber: 11
					}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mx-auto mt-8 w-40 translate-y-12",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
							src: appScreens[5].src,
							alt: appScreens[5].alt
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 50,
							columnNumber: 13
						}, void 0)
					}, void 0, false, {
						fileName: _jsxFileName$10,
						lineNumber: 49,
						columnNumber: 11
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 41,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
					...reveal,
					transition: {
						...reveal.transition,
						delay: .12
					},
					className: "vx-panel p-7 md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Zap, { className: "h-8 w-8 text-primary" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 55,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "mt-6 text-xl font-semibold text-foreground",
							children: "Low-End Optimization"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 56,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Lightweight 30.16 MB APK engineered to run smoothly on 2GB RAM budget Android smartphones running Android 7.0+."
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 57,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 54,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.article, {
					...reveal,
					transition: {
						...reveal.transition,
						delay: .16
					},
					className: "vx-panel p-7 md:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bell, { className: "h-8 w-8 text-primary" }, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 63,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "mt-6 text-xl font-semibold text-foreground",
							children: "Match Alerts"
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 64,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Push notifications deliver Free Fire daily room IDs and BGMI match timings before every tournament starts."
						}, void 0, false, {
							fileName: _jsxFileName$10,
							lineNumber: 65,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$10,
					lineNumber: 62,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$10,
			lineNumber: 27,
			columnNumber: 7
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$10,
		lineNumber: 16,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName$10,
	lineNumber: 15,
	columnNumber: 3
}, void 0);
var _jsxFileName$9 = "/app/applet/src/components/FAQSection.tsx";
var FAQSection = () => {
	const handleToggle = () => {
		playSound("/sounds/external-link.mp3", .25);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "faq",
		className: "relative bg-secondary py-24 md:py-32",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "lg:sticky lg:top-28 lg:self-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-4xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-5xl",
							children: "Questions, answered"
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 15,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-6 max-w-sm text-lg text-muted-foreground",
							children: "Joining BGMI and Free Fire rooms, entry fees, and UPI payouts. Still stuck?"
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 18,
							columnNumber: 13
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/contact",
							className: "mt-6 inline-flex font-semibold text-primary underline-offset-4 hover:underline",
							children: "Talk to support"
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 21,
							columnNumber: 13
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$9,
					lineNumber: 14,
					columnNumber: 11
				}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "divide-y divide-border/60",
					children: faqs.map((faq) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("details", {
						onToggle: handleToggle,
						className: "group",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("summary", {
							className: "flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left text-lg font-semibold text-foreground transition-colors hover:text-primary md:text-xl [&::-webkit-details-marker]:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "m-0 font-semibold text-inherit",
								children: faq.question
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 37,
								columnNumber: 19
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
								className: "h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$9,
								lineNumber: 38,
								columnNumber: 19
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$9,
							lineNumber: 36,
							columnNumber: 17
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "pb-6 text-base leading-relaxed text-muted-foreground",
							children: faq.answer
						}, void 0, false, {
							fileName: _jsxFileName$9,
							lineNumber: 40,
							columnNumber: 17
						}, void 0)]
					}, faq.question, true, {
						fileName: _jsxFileName$9,
						lineNumber: 31,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$9,
					lineNumber: 29,
					columnNumber: 11
				}, void 0)]
			}, void 0, true, {
				fileName: _jsxFileName$9,
				lineNumber: 13,
				columnNumber: 9
			}, void 0)
		}, void 0, false, {
			fileName: _jsxFileName$9,
			lineNumber: 12,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$9,
		lineNumber: 11,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$8 = "/app/applet/src/components/DownloadCTA.tsx";
var DownloadCTA = () => {
	const navigate = useNavigate$1();
	const handleDownload = () => {
		playDownloadSound();
		navigate("/download");
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "contact",
		className: "py-24",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(motion.div, {
				initial: {
					opacity: 0,
					y: 40
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: { once: true },
				transition: {
					duration: .7,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "vx-panel grid items-center gap-10 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "vx-grid-bg absolute inset-0 pointer-events-none",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 26,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative text-center md:text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "vx-eyebrow",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "vx-dot" }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 28,
									columnNumber: 42
								}, void 0), " Free · Android 7.0+"]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 28,
								columnNumber: 13
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "mt-5 font-display text-4xl leading-tight text-foreground sm:text-6xl",
								children: ["Your next lobby ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-gradient text-glow",
									children: "starts tonight."
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 30,
									columnNumber: 31
								}, void 0)]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 29,
								columnNumber: 13
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-4 max-w-md text-muted-foreground md:mx-0 mx-auto",
								children: "Grab the app, join a room, and see how you stack up. iOS is on the way."
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 32,
								columnNumber: 13
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimatedButton, {
								variant: "hero",
								size: "xl",
								className: "pulse-glow mt-8 rounded-full px-8",
								onClick: handleDownload,
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "h-5 w-5" }, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 36,
									columnNumber: 15
								}, void 0), " Download for Android"]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 35,
								columnNumber: 13
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 27,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative mx-auto h-72 w-52 sm:h-80",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 rounded-full bg-primary/30 blur-[90px]" }, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 40,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative rotate-6 translate-y-6",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IPhoneMockup, {
								src: appScreens[1].src,
								alt: appScreens[1].alt
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 42,
								columnNumber: 15
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 41,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 39,
						columnNumber: 11
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName$8,
				lineNumber: 19,
				columnNumber: 9
			}, void 0)
		}, void 0, false, {
			fileName: _jsxFileName$8,
			lineNumber: 18,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$8,
		lineNumber: 17,
		columnNumber: 5
	}, void 0);
};
/** Plays a sound whenever an external link (target="_blank") is clicked anywhere on the page. */
var useExternalLinkSound = () => {
	(0, import_react.useEffect)(() => {
		const handler = (e) => {
			const anchor = e.target.closest?.("a");
			if (anchor && anchor.target === "_blank") playExternalLinkSound();
		};
		document.addEventListener("click", handler, true);
		return () => document.removeEventListener("click", handler, true);
	}, []);
};
var _jsxFileName$7 = "/app/applet/src/components/BackToTop.tsx";
var BackToTop = () => {
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const onScroll = () => {
			if (frame) return;
			frame = window.requestAnimationFrame(() => {
				frame = 0;
				setVisible(window.scrollY > 800);
			});
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, []);
	const scrollToTop = () => {
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		window.scrollTo({
			top: 0,
			behavior: reduce ? "auto" : "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		className: "back-to-top",
		"data-visible": visible,
		"aria-hidden": !visible,
		tabIndex: visible ? 0 : -1,
		onClick: scrollToTop,
		"aria-label": "Back to top",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronUp, { className: "h-5 w-5" }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 40,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$7,
		lineNumber: 31,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$6 = "/app/applet/src/components/Reveal.tsx";
/**
* GPU-only scroll reveal. Uses IntersectionObserver + a CSS class swap,
* so there is no JS animation loop — stays smooth on mid-range Androids.
*/
var Reveal = ({ children, delay = 0, className }) => {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		if (typeof IntersectionObserver === "undefined") {
			setShown(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				setShown(true);
				observer.disconnect();
			}
		}, {
			rootMargin: "0px 0px -12% 0px",
			threshold: .08
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref,
		className: `reveal${shown ? " is-revealed" : ""}${className ? ` ${className}` : ""}`,
		style: delay ? { transitionDelay: `${delay}ms` } : void 0,
		children
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 42,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$5 = "/app/applet/src/components/reactbits/CountUp.tsx";
function CountUp({ to, from = 0, direction = "up", delay = 0, duration = 2, className = "", startWhen = true, separator = "", onStart, onEnd }) {
	const ref = (0, import_react.useRef)(null);
	const motionValue = useMotionValue(direction === "down" ? to : from);
	const damping = 20 + 40 * (1 / duration);
	const stiffness = 100 * (1 / duration);
	const springValue = useSpring(motionValue, {
		damping,
		stiffness
	});
	const isInView = useInView(ref, {
		once: true,
		margin: "0px"
	});
	const getDecimalPlaces = (num) => {
		const str = num.toString();
		if (str.includes(".")) {
			const decimals = str.split(".")[1];
			if (parseInt(decimals) !== 0) return decimals.length;
		}
		return 0;
	};
	const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));
	const formatValue = (0, import_react.useCallback)((latest) => {
		const hasDecimals = maxDecimals > 0;
		const options = {
			useGrouping: !!separator,
			minimumFractionDigits: hasDecimals ? maxDecimals : 0,
			maximumFractionDigits: hasDecimals ? maxDecimals : 0
		};
		const formatted = Intl.NumberFormat("en-US", options).format(latest);
		return separator ? formatted.replace(/,/g, separator) : formatted;
	}, [maxDecimals, separator]);
	(0, import_react.useEffect)(() => {
		if (!isInView || !startWhen) return void 0;
		const start = direction === "down" ? to : from;
		motionValue.jump(start);
		springValue.jump(start);
		if (ref.current) ref.current.textContent = formatValue(start);
		onStart?.();
		const t1 = setTimeout(() => motionValue.set(direction === "down" ? from : to), delay * 1e3);
		const t2 = setTimeout(() => onEnd?.(), delay * 1e3 + duration * 1e3);
		return () => {
			clearTimeout(t1);
			clearTimeout(t2);
		};
	}, [
		isInView,
		startWhen,
		motionValue,
		direction,
		from,
		to,
		delay,
		onStart,
		onEnd,
		duration
	]);
	(0, import_react.useEffect)(() => {
		const unsub = springValue.on("change", (latest) => {
			if (ref.current) ref.current.textContent = formatValue(latest);
		});
		return () => unsub();
	}, [springValue, formatValue]);
	const finalValue = direction === "down" ? from : to;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className,
		ref,
		"data-target": finalValue,
		suppressHydrationWarning: true,
		children: formatValue(finalValue)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 88,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/app/applet/src/components/PlayerVoices.tsx";
var CACHE_KEY = "vx-social-proof";
var readCache = () => {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(CACHE_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
};
var Stars = ({ rating }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	className: "flex items-center gap-1",
	"aria-hidden": "true",
	children: [
		1,
		2,
		3,
		4,
		5
	].map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Star, { className: `h-4 w-4 ${i <= Math.round(rating) ? "text-primary" : "text-muted-foreground/30"}` }, i, false, {
		fileName: _jsxFileName$4,
		lineNumber: 22,
		columnNumber: 7
	}, void 0))
}, void 0, false, {
	fileName: _jsxFileName$4,
	lineNumber: 20,
	columnNumber: 3
}, void 0);
var PlayerVoices = () => {
	const [data, setData] = (0, import_react.useState)(readCache);
	const [cached] = (0, import_react.useState)(readCache);
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchSocialProof().then((config) => {
			if (!active) return;
			setData(config);
			try {
				window.localStorage.setItem(CACHE_KEY, JSON.stringify(config));
			} catch {}
		});
		return () => {
			active = false;
		};
	}, []);
	if (!data && cached) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "py-20",
		"aria-busy": "true",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Skeleton, { className: "mx-auto h-10 w-64" }, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 56,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Skeleton, { className: "mx-auto mt-4 h-4 w-80" }, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 57,
					columnNumber: 11
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-10 grid gap-4 sm:grid-cols-3",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Skeleton, { className: "h-40 rounded-2xl" }, i, false, {
						fileName: _jsxFileName$4,
						lineNumber: 60,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 58,
					columnNumber: 11
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 55,
			columnNumber: 9
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 54,
		columnNumber: 7
	}, void 0);
	if (!data) return null;
	const stats = [
		{
			label: "Tournaments hosted",
			value: data.tournamentsHosted,
			Icon: Trophy
		},
		{
			label: "Payouts sent",
			value: data.payoutsSent,
			Icon: ShieldCheck
		},
		{
			label: "Player reviews",
			value: data.reviews,
			Icon: Users
		}
	].filter((stat) => stat.value > 0);
	const hasRating = data.rating > 0 && data.reviews > 0;
	if (!stats.length && !data.testimonials.length && !hasRating) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "player-voices",
		className: "py-20",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-primary",
							children: "Real players"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 85,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-3xl font-bold text-foreground sm:text-4xl",
							children: "What the squad says"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 88,
							columnNumber: 11
						}, void 0),
						hasRating ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-4 flex items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stars, { rating: data.rating }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 93,
								columnNumber: 15
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-semibold text-foreground",
										children: data.rating.toFixed(1)
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 95,
										columnNumber: 17
									}, void 0),
									" from",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CountUp, {
										to: data.reviews,
										separator: ",",
										className: "font-semibold text-foreground"
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 96,
										columnNumber: 17
									}, void 0),
									" reviews"
								]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 94,
								columnNumber: 15
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 92,
							columnNumber: 13
						}, void 0) : null
					]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 84,
					columnNumber: 9
				}, void 0),
				stats.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-10 grid gap-4 sm:grid-cols-3",
					children: stats.map(({ label, value, Icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "glass-card flex items-center gap-4 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, { className: "h-5 w-5 text-primary" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 107,
								columnNumber: 19
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 106,
							columnNumber: 17
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-2xl font-bold text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CountUp, {
								to: value,
								separator: ","
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 111,
								columnNumber: 21
							}, void 0)
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 110,
							columnNumber: 19
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm text-muted-foreground",
							children: label
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 113,
							columnNumber: 19
						}, void 0)] }, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 109,
							columnNumber: 17
						}, void 0)]
					}, label, true, {
						fileName: _jsxFileName$4,
						lineNumber: 105,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 103,
					columnNumber: 11
				}, void 0) : null,
				data.testimonials.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 grid gap-4 md:grid-cols-3",
					children: data.testimonials.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
						className: "glass-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
							className: "text-sm leading-6 text-muted-foreground",
							children: [
								"\"",
								item.quote,
								"\""
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 124,
							columnNumber: 17
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
							className: "mt-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-semibold text-foreground",
								children: item.name || "VeloRix player"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 126,
								columnNumber: 19
							}, void 0), item.handle ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-muted-foreground",
								children: [" · ", item.handle]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 127,
								columnNumber: 34
							}, void 0) : null]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 125,
							columnNumber: 17
						}, void 0)]
					}, `${item.name}-${item.quote.slice(0, 12)}`, true, {
						fileName: _jsxFileName$4,
						lineNumber: 123,
						columnNumber: 15
					}, void 0))
				}, void 0, false, {
					fileName: _jsxFileName$4,
					lineNumber: 121,
					columnNumber: 11
				}, void 0) : null
			]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 83,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 82,
		columnNumber: 5
	}, void 0);
};
var frame_01_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$17,
	content_type: () => content_type$17,
	created_at: () => created_at$17,
	default: () => frame_01_webp_asset_default,
	original_filename: () => original_filename$17,
	project_id: () => project_id$17,
	r2_key: () => r2_key$17,
	size: () => size$17,
	url: () => url$17,
	version: () => 1
});
var asset_id$17 = "e48033b4-7ec0-4abf-a687-3b0cf35ebf55";
var project_id$17 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$17 = "/__l5e/assets-v1/e48033b4-7ec0-4abf-a687-3b0cf35ebf55/frame-01.webp";
var r2_key$17 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/e48033b4-7ec0-4abf-a687-3b0cf35ebf55/frame-01.webp";
var original_filename$17 = "frame-01.webp";
var size$17 = 8232;
var content_type$17 = "image/webp";
var created_at$17 = "2026-10-29T15:32:11Z";
var frame_01_webp_asset_default = {
	version: 1,
	asset_id: asset_id$17,
	project_id: project_id$17,
	url: url$17,
	r2_key: r2_key$17,
	original_filename: original_filename$17,
	size: size$17,
	content_type: content_type$17,
	created_at: created_at$17
};
var frame_02_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$16,
	content_type: () => content_type$16,
	created_at: () => created_at$16,
	default: () => frame_02_webp_asset_default,
	original_filename: () => original_filename$16,
	project_id: () => project_id$16,
	r2_key: () => r2_key$16,
	size: () => size$16,
	url: () => url$16,
	version: () => 1
});
var asset_id$16 = "1f925830-cacd-45d6-be0d-1bc8e3706705";
var project_id$16 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$16 = "/__l5e/assets-v1/1f925830-cacd-45d6-be0d-1bc8e3706705/frame-02.webp";
var r2_key$16 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/1f925830-cacd-45d6-be0d-1bc8e3706705/frame-02.webp";
var original_filename$16 = "frame-02.webp";
var size$16 = 8598;
var content_type$16 = "image/webp";
var created_at$16 = "2026-10-29T15:32:14Z";
var frame_02_webp_asset_default = {
	version: 1,
	asset_id: asset_id$16,
	project_id: project_id$16,
	url: url$16,
	r2_key: r2_key$16,
	original_filename: original_filename$16,
	size: size$16,
	content_type: content_type$16,
	created_at: created_at$16
};
var frame_03_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$15,
	content_type: () => content_type$15,
	created_at: () => created_at$15,
	default: () => frame_03_webp_asset_default,
	original_filename: () => original_filename$15,
	project_id: () => project_id$15,
	r2_key: () => r2_key$15,
	size: () => size$15,
	url: () => url$15,
	version: () => 1
});
var asset_id$15 = "fd166608-6277-4850-b71a-006021cf5d3f";
var project_id$15 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$15 = "/__l5e/assets-v1/fd166608-6277-4850-b71a-006021cf5d3f/frame-03.webp";
var r2_key$15 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/fd166608-6277-4850-b71a-006021cf5d3f/frame-03.webp";
var original_filename$15 = "frame-03.webp";
var size$15 = 8552;
var content_type$15 = "image/webp";
var created_at$15 = "2026-10-29T15:32:21Z";
var frame_03_webp_asset_default = {
	version: 1,
	asset_id: asset_id$15,
	project_id: project_id$15,
	url: url$15,
	r2_key: r2_key$15,
	original_filename: original_filename$15,
	size: size$15,
	content_type: content_type$15,
	created_at: created_at$15
};
var frame_04_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$14,
	content_type: () => content_type$14,
	created_at: () => created_at$14,
	default: () => frame_04_webp_asset_default,
	original_filename: () => original_filename$14,
	project_id: () => project_id$14,
	r2_key: () => r2_key$14,
	size: () => size$14,
	url: () => url$14,
	version: () => 1
});
var asset_id$14 = "7cb56ea9-9039-48ae-869e-46febaffebf5";
var project_id$14 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$14 = "/__l5e/assets-v1/7cb56ea9-9039-48ae-869e-46febaffebf5/frame-04.webp";
var r2_key$14 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/7cb56ea9-9039-48ae-869e-46febaffebf5/frame-04.webp";
var original_filename$14 = "frame-04.webp";
var size$14 = 8880;
var content_type$14 = "image/webp";
var created_at$14 = "2026-10-29T15:32:26Z";
var frame_04_webp_asset_default = {
	version: 1,
	asset_id: asset_id$14,
	project_id: project_id$14,
	url: url$14,
	r2_key: r2_key$14,
	original_filename: original_filename$14,
	size: size$14,
	content_type: content_type$14,
	created_at: created_at$14
};
var frame_05_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$13,
	content_type: () => content_type$13,
	created_at: () => created_at$13,
	default: () => frame_05_webp_asset_default,
	original_filename: () => original_filename$13,
	project_id: () => project_id$13,
	r2_key: () => r2_key$13,
	size: () => size$13,
	url: () => url$13,
	version: () => 1
});
var asset_id$13 = "9a9f7f19-6ba5-4598-8c30-335b983c81e9";
var project_id$13 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$13 = "/__l5e/assets-v1/9a9f7f19-6ba5-4598-8c30-335b983c81e9/frame-05.webp";
var r2_key$13 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/9a9f7f19-6ba5-4598-8c30-335b983c81e9/frame-05.webp";
var original_filename$13 = "frame-05.webp";
var size$13 = 9174;
var content_type$13 = "image/webp";
var created_at$13 = "2026-10-29T15:32:31Z";
var frame_05_webp_asset_default = {
	version: 1,
	asset_id: asset_id$13,
	project_id: project_id$13,
	url: url$13,
	r2_key: r2_key$13,
	original_filename: original_filename$13,
	size: size$13,
	content_type: content_type$13,
	created_at: created_at$13
};
var frame_06_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$12,
	content_type: () => content_type$12,
	created_at: () => created_at$12,
	default: () => frame_06_webp_asset_default,
	original_filename: () => original_filename$12,
	project_id: () => project_id$12,
	r2_key: () => r2_key$12,
	size: () => size$12,
	url: () => url$12,
	version: () => 1
});
var asset_id$12 = "67ee659c-d700-4737-8456-adaff30ad518";
var project_id$12 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$12 = "/__l5e/assets-v1/67ee659c-d700-4737-8456-adaff30ad518/frame-06.webp";
var r2_key$12 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/67ee659c-d700-4737-8456-adaff30ad518/frame-06.webp";
var original_filename$12 = "frame-06.webp";
var size$12 = 9060;
var content_type$12 = "image/webp";
var created_at$12 = "2026-10-29T15:32:36Z";
var frame_06_webp_asset_default = {
	version: 1,
	asset_id: asset_id$12,
	project_id: project_id$12,
	url: url$12,
	r2_key: r2_key$12,
	original_filename: original_filename$12,
	size: size$12,
	content_type: content_type$12,
	created_at: created_at$12
};
var frame_07_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$11,
	content_type: () => content_type$11,
	created_at: () => created_at$11,
	default: () => frame_07_webp_asset_default,
	original_filename: () => original_filename$11,
	project_id: () => project_id$11,
	r2_key: () => r2_key$11,
	size: () => size$11,
	url: () => url$11,
	version: () => 1
});
var asset_id$11 = "fcae5332-d66c-449b-a131-bd73fbc01df3";
var project_id$11 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$11 = "/__l5e/assets-v1/fcae5332-d66c-449b-a131-bd73fbc01df3/frame-07.webp";
var r2_key$11 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/fcae5332-d66c-449b-a131-bd73fbc01df3/frame-07.webp";
var original_filename$11 = "frame-07.webp";
var size$11 = 5950;
var content_type$11 = "image/webp";
var created_at$11 = "2026-10-29T15:32:40Z";
var frame_07_webp_asset_default = {
	version: 1,
	asset_id: asset_id$11,
	project_id: project_id$11,
	url: url$11,
	r2_key: r2_key$11,
	original_filename: original_filename$11,
	size: size$11,
	content_type: content_type$11,
	created_at: created_at$11
};
var frame_08_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$10,
	content_type: () => content_type$10,
	created_at: () => created_at$10,
	default: () => frame_08_webp_asset_default,
	original_filename: () => original_filename$10,
	project_id: () => project_id$10,
	r2_key: () => r2_key$10,
	size: () => size$10,
	url: () => url$10,
	version: () => 1
});
var asset_id$10 = "123c3447-0419-45ea-930a-2d338c76be5e";
var project_id$10 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$10 = "/__l5e/assets-v1/123c3447-0419-45ea-930a-2d338c76be5e/frame-08.webp";
var r2_key$10 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/123c3447-0419-45ea-930a-2d338c76be5e/frame-08.webp";
var original_filename$10 = "frame-08.webp";
var size$10 = 5456;
var content_type$10 = "image/webp";
var created_at$10 = "2026-10-29T15:32:44Z";
var frame_08_webp_asset_default = {
	version: 1,
	asset_id: asset_id$10,
	project_id: project_id$10,
	url: url$10,
	r2_key: r2_key$10,
	original_filename: original_filename$10,
	size: size$10,
	content_type: content_type$10,
	created_at: created_at$10
};
var frame_09_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$9,
	content_type: () => content_type$9,
	created_at: () => created_at$9,
	default: () => frame_09_webp_asset_default,
	original_filename: () => original_filename$9,
	project_id: () => project_id$9,
	r2_key: () => r2_key$9,
	size: () => size$9,
	url: () => url$9,
	version: () => 1
});
var asset_id$9 = "0546e192-069d-4499-bbfd-76d4a307392e";
var project_id$9 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$9 = "/__l5e/assets-v1/0546e192-069d-4499-bbfd-76d4a307392e/frame-09.webp";
var r2_key$9 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/0546e192-069d-4499-bbfd-76d4a307392e/frame-09.webp";
var original_filename$9 = "frame-09.webp";
var size$9 = 5622;
var content_type$9 = "image/webp";
var created_at$9 = "2026-10-29T15:32:47Z";
var frame_09_webp_asset_default = {
	version: 1,
	asset_id: asset_id$9,
	project_id: project_id$9,
	url: url$9,
	r2_key: r2_key$9,
	original_filename: original_filename$9,
	size: size$9,
	content_type: content_type$9,
	created_at: created_at$9
};
var frame_10_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$8,
	content_type: () => content_type$8,
	created_at: () => created_at$8,
	default: () => frame_10_webp_asset_default,
	original_filename: () => original_filename$8,
	project_id: () => project_id$8,
	r2_key: () => r2_key$8,
	size: () => size$8,
	url: () => url$8,
	version: () => 1
});
var asset_id$8 = "e2b115a8-8f0e-40ae-914e-807f14ffe2c0";
var project_id$8 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$8 = "/__l5e/assets-v1/e2b115a8-8f0e-40ae-914e-807f14ffe2c0/frame-10.webp";
var r2_key$8 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/e2b115a8-8f0e-40ae-914e-807f14ffe2c0/frame-10.webp";
var original_filename$8 = "frame-10.webp";
var size$8 = 8098;
var content_type$8 = "image/webp";
var created_at$8 = "2026-10-29T15:32:51Z";
var frame_10_webp_asset_default = {
	version: 1,
	asset_id: asset_id$8,
	project_id: project_id$8,
	url: url$8,
	r2_key: r2_key$8,
	original_filename: original_filename$8,
	size: size$8,
	content_type: content_type$8,
	created_at: created_at$8
};
var frame_11_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$7,
	content_type: () => content_type$7,
	created_at: () => created_at$7,
	default: () => frame_11_webp_asset_default,
	original_filename: () => original_filename$7,
	project_id: () => project_id$7,
	r2_key: () => r2_key$7,
	size: () => size$7,
	url: () => url$7,
	version: () => 1
});
var asset_id$7 = "4b99d34a-e8ed-4bb4-9b50-2bdf017dc04d";
var project_id$7 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$7 = "/__l5e/assets-v1/4b99d34a-e8ed-4bb4-9b50-2bdf017dc04d/frame-11.webp";
var r2_key$7 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/4b99d34a-e8ed-4bb4-9b50-2bdf017dc04d/frame-11.webp";
var original_filename$7 = "frame-11.webp";
var size$7 = 9050;
var content_type$7 = "image/webp";
var created_at$7 = "2026-10-29T15:32:54Z";
var frame_11_webp_asset_default = {
	version: 1,
	asset_id: asset_id$7,
	project_id: project_id$7,
	url: url$7,
	r2_key: r2_key$7,
	original_filename: original_filename$7,
	size: size$7,
	content_type: content_type$7,
	created_at: created_at$7
};
var frame_12_webp_asset_exports = /* @__PURE__ */ __exportAll({
	asset_id: () => asset_id$6,
	content_type: () => content_type$6,
	created_at: () => created_at$6,
	default: () => frame_12_webp_asset_default,
	original_filename: () => original_filename$6,
	project_id: () => project_id$6,
	r2_key: () => r2_key$6,
	size: () => size$6,
	url: () => url$6,
	version: () => 1
});
var asset_id$6 = "b0eb4d71-105c-4c71-804b-f6ca59cba420";
var project_id$6 = "5db472fc-ec74-49c0-a264-63e2c6811059";
var url$6 = "/__l5e/assets-v1/b0eb4d71-105c-4c71-804b-f6ca59cba420/frame-12.webp";
var r2_key$6 = "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/b0eb4d71-105c-4c71-804b-f6ca59cba420/frame-12.webp";
var original_filename$6 = "frame-12.webp";
var size$6 = 9384;
var content_type$6 = "image/webp";
var created_at$6 = "2026-10-29T15:32:57Z";
var frame_12_webp_asset_default = {
	version: 1,
	asset_id: asset_id$6,
	project_id: project_id$6,
	url: url$6,
	r2_key: r2_key$6,
	original_filename: original_filename$6,
	size: size$6,
	content_type: content_type$6,
	created_at: created_at$6
};
var _jsxFileName$3 = "/app/applet/src/components/FrameParallax.tsx";
var modules = /* #__PURE__ */ Object.assign({
	"/src/assets/frames/frame-01.webp.asset.json": frame_01_webp_asset_exports,
	"/src/assets/frames/frame-02.webp.asset.json": frame_02_webp_asset_exports,
	"/src/assets/frames/frame-03.webp.asset.json": frame_03_webp_asset_exports,
	"/src/assets/frames/frame-04.webp.asset.json": frame_04_webp_asset_exports,
	"/src/assets/frames/frame-05.webp.asset.json": frame_05_webp_asset_exports,
	"/src/assets/frames/frame-06.webp.asset.json": frame_06_webp_asset_exports,
	"/src/assets/frames/frame-07.webp.asset.json": frame_07_webp_asset_exports,
	"/src/assets/frames/frame-08.webp.asset.json": frame_08_webp_asset_exports,
	"/src/assets/frames/frame-09.webp.asset.json": frame_09_webp_asset_exports,
	"/src/assets/frames/frame-10.webp.asset.json": frame_10_webp_asset_exports,
	"/src/assets/frames/frame-11.webp.asset.json": frame_11_webp_asset_exports,
	"/src/assets/frames/frame-12.webp.asset.json": frame_12_webp_asset_exports
});
var frames = Object.keys(modules).sort().map((k) => modules[k].default.url);
var beats = [
	{
		at: 0,
		title: "Lobby fills up.",
		body: "Room ID drops, squads lock in."
	},
	{
		at: .34,
		title: "Zone closes in.",
		body: "Every fight counts toward the prize pool."
	},
	{
		at: .67,
		title: "Last squad standing.",
		body: "Result verified, cash on its way to UPI."
	}
];
/** Pinned full-screen section that swaps frames as you scroll, so it plays like a video. */
var FrameParallax = () => {
	const trackRef = (0, import_react.useRef)(null);
	const [idx, setIdx] = (0, import_react.useState)(0);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setHydrated(true);
		frames.forEach((src) => {
			const img = new Image();
			img.src = src;
		});
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let raf = 0;
		const update = () => {
			raf = 0;
			const el = trackRef.current;
			if (!el) return;
			const r = el.getBoundingClientRect();
			const total = r.height - window.innerHeight;
			const p = Math.min(1, Math.max(0, -r.top / (total || 1)));
			setProgress(p);
			setIdx(Math.min(frames.length - 1, Math.floor(p * frames.length)));
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, []);
	const beat = [...beats].reverse().find((b) => progress >= b.at) ?? beats[0];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		ref: trackRef,
		"aria-labelledby": "frames-heading",
		className: "relative h-[200svh] md:h-[300vh]",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "sticky top-0 h-[100svh] w-full overflow-hidden bg-background",
			children: [
				(hydrated ? frames : frames.slice(0, 1)).map((src, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src,
					alt: "",
					"aria-hidden": "true",
					decoding: "async",
					className: "absolute inset-0 h-full w-full object-cover",
					style: { opacity: i === idx ? 1 : 0 }
				}, src, false, {
					fileName: _jsxFileName$3,
					lineNumber: 61,
					columnNumber: 11
				}, void 0)),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/70" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 71,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative z-10 flex h-full flex-col justify-between px-5 pb-12 pt-24 md:px-12",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Match replay" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 75,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-mono",
							children: [
								String(idx + 1).padStart(2, "0"),
								" / ",
								String(frames.length).padStart(2, "0")
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 76,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 74,
						columnNumber: 11
					}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "frames-heading",
								className: "animate-fade-in font-display text-4xl leading-none text-foreground md:text-7xl",
								children: beat.title
							}, beat.title, false, {
								fileName: _jsxFileName$3,
								lineNumber: 81,
								columnNumber: 13
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-muted-foreground md:text-lg",
								children: beat.body
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 84,
								columnNumber: 13
							}, void 0),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6 h-0.5 w-full max-w-sm overflow-hidden rounded-full bg-border",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "h-full origin-left bg-primary",
									style: { transform: `scaleX(${progress})` }
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 86,
									columnNumber: 15
								}, void 0)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 85,
								columnNumber: 13
							}, void 0)
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 80,
						columnNumber: 11
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 73,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 59,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 58,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$2 = "/app/applet/src/components/reactbits/ProfileCard.tsx";
var GRAIN = `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>")}")`;
var DARK = {
	"--pc-frame": "rgba(20, 8, 12, 0.72)",
	"--pc-frame-edge": "rgba(255, 255, 255, 0.08)",
	"--pc-frame-highlight": "rgba(255, 255, 255, 0.07)",
	"--pc-frame-shadow": "0 22px 44px -20px rgba(0,0,0,.8), 0 6px 16px -8px rgba(0,0,0,.5)",
	"--pc-tile": "linear-gradient(180deg, #1a0a0f 0%, #050203 100%)",
	"--pc-tile-edge": "rgba(255, 255, 255, 0.07)",
	"--pc-tile-highlight": "rgba(255, 255, 255, 0.12)",
	"--pc-tile-shadow": "0 4px 10px -4px rgba(0,0,0,.7)",
	"--pc-ink": "#f4f4f5",
	"--pc-muted": "rgba(244,244,245,.6)",
	"--pc-hover": "brightness(1.12)",
	"--pc-press": "brightness(0.8)",
	"--pc-shade": "rgba(0,0,0,.4)",
	"--pc-blend": "color-dodge",
	"--pc-holo-filter": "hue-rotate(0deg)",
	"--pc-sheen": "rgba(255,255,255,.16)"
};
var clamp = (v, a, b) => Math.min(b, Math.max(a, v));
var ProfileCard = ({ avatarUrl, name, title, handle, status, statusColor = "#22c55e", contactText, onContactClick, holo = .8, glare = .5, tiltStrength = 12, parallax = 8, radius = 16, className = "" }) => {
	const rootRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const size = {
			w: root.offsetWidth,
			h: root.offsetHeight
		};
		const x = {
			p: 0,
			v: 0,
			t: 0
		}, y = {
			p: 0,
			v: 0,
			t: 0
		}, light = {
			p: 0,
			t: 0
		};
		let raf = 0, last = 0, slowUntil = 0, touchId = null;
		const write = () => {
			const angle = reduced ? 0 : tiltStrength;
			const tilt = Math.min(1, Math.hypot(x.p, y.p));
			const s = root.style;
			s.setProperty("--pc-light-x", `${((x.p + 1) * .5 * size.w).toFixed(1)}px`);
			s.setProperty("--pc-light-y", `${((y.p + 1) * .5 * size.h).toFixed(1)}px`);
			s.setProperty("--pc-pointer-x", `${((x.p + 1) * 50).toFixed(2)}%`);
			s.setProperty("--pc-pointer-y", `${((y.p + 1) * 50).toFixed(2)}%`);
			s.setProperty("--pc-band-x", `${(50 + x.p * 15).toFixed(2)}%`);
			s.setProperty("--pc-band-y", `${(50 + y.p * 15).toFixed(2)}%`);
			s.setProperty("--pc-rotate-x", `${(y.p * angle).toFixed(3)}deg`);
			s.setProperty("--pc-rotate-y", `${(-x.p * angle).toFixed(3)}deg`);
			s.setProperty("--pc-shift-x", `${(x.p * (reduced ? 0 : parallax)).toFixed(2)}px`);
			s.setProperty("--pc-shift-y", `${(y.p * (reduced ? 0 : parallax)).toFixed(2)}px`);
			s.setProperty("--pc-reach", tilt.toFixed(4));
			s.setProperty("--pc-tilt", (tilt * light.p).toFixed(4));
			s.setProperty("--pc-active", light.p.toFixed(4));
		};
		const frame = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3 || 0);
			last = now;
			const slow = now < slowUntil;
			const k = slow ? 24 : 120, d = slow ? 9 : 16;
			const steps = Math.max(1, Math.ceil(dt * 120)), h = dt / steps;
			for (let i = 0; i < steps; i++) for (const a of [x, y]) {
				a.v += (k * (a.t - a.p) - d * a.v) * h;
				a.p += a.v * h;
			}
			const tau = light.t > light.p ? .18 : slow ? .9 : .45;
			light.p += (light.t - light.p) * (1 - Math.exp(-dt / tau));
			write();
			if ([
				x.t - x.p,
				y.t - y.p,
				x.v,
				y.v
			].some((n) => Math.abs(n) > 5e-4) || Math.abs(light.t - light.p) > .002) raf = requestAnimationFrame(frame);
			else {
				x.p = x.t;
				y.p = y.t;
				light.p = light.t;
				write();
				raf = 0;
			}
		};
		const wake = () => {
			if (raf) return;
			last = performance.now();
			raf = requestAnimationFrame(frame);
		};
		const aim = (nx, ny, on = true) => {
			x.t = clamp(nx, -1, 1);
			y.t = clamp(ny, -1, 1);
			light.t = on ? 1 : 0;
			slowUntil = 0;
			wake();
		};
		const aimAt = (e) => {
			const r = root.getBoundingClientRect();
			if (r.width && r.height) aim((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1);
		};
		const onEnter = (e) => {
			if (e.pointerType === "mouse") aimAt(e);
		};
		const onMove = (e) => {
			if (e.pointerType === "mouse" || e.pointerId === touchId) aimAt(e);
		};
		const onLeave = (e) => {
			if (e.pointerType === "mouse") aim(0, 0, false);
		};
		const onDown = (e) => {
			if (e.pointerType === "mouse") return;
			touchId = e.pointerId;
			aimAt(e);
		};
		const onUp = (e) => {
			if (e.pointerId !== touchId) return;
			touchId = null;
			aim(0, 0, false);
		};
		root.addEventListener("pointerenter", onEnter);
		root.addEventListener("pointermove", onMove);
		root.addEventListener("pointerleave", onLeave);
		root.addEventListener("pointerdown", onDown);
		root.addEventListener("pointerup", onUp);
		root.addEventListener("pointercancel", onUp);
		const ro = new ResizeObserver(() => {
			size.w = root.offsetWidth;
			size.h = root.offsetHeight;
			write();
		});
		ro.observe(root);
		if (!reduced) {
			x.p = .62;
			y.p = -.55;
			light.p = 1;
			slowUntil = performance.now() + 1400;
			write();
			wake();
		} else write();
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			root.removeEventListener("pointerenter", onEnter);
			root.removeEventListener("pointermove", onMove);
			root.removeEventListener("pointerleave", onLeave);
			root.removeEventListener("pointerdown", onDown);
			root.removeEventListener("pointerup", onUp);
			root.removeEventListener("pointercancel", onUp);
		};
	}, [
		avatarUrl,
		tiltStrength,
		parallax
	]);
	const style = {
		...DARK,
		"--pc-radius": `${radius}px`,
		"--pc-backdrop": "var(--pc-tile)",
		"--pc-holo": clamp(holo, 0, 1),
		"--pc-glare": clamp(glare, 0, 1),
		"--pc-parallax": `${parallax}px`,
		"--pc-status": statusColor,
		"--pc-grain": GRAIN,
		"--pc-pattern": "linear-gradient(#000, #000)",
		"--pc-pattern-size": "100% 100%",
		"--pc-holo-gain": .75,
		"--pc-holo-detail": 0
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: rootRef,
		className: `profile-card ${className}`.trim(),
		style,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "profile-card__body",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "profile-card__tile",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__sheen" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 142,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "profile-card__holo",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__holo-glow" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 144,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__holo-shift" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 145,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 143,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							className: "profile-card__photo",
							src: avatarUrl,
							alt: name,
							width: 768,
							height: 960,
							draggable: false
						}, avatarUrl, false, {
							fileName: _jsxFileName$2,
							lineNumber: 147,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__scrim" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 148,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "profile-card__info",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "profile-card__name",
								children: name
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 150,
								columnNumber: 13
							}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "profile-card__title",
								children: title
							}, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 151,
								columnNumber: 13
							}, void 0)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 149,
							columnNumber: 11
						}, void 0),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__tile-rim" }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 153,
							columnNumber: 11
						}, void 0)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 141,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "profile-card__footer",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "profile-card__meta",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "profile-card__handle",
							children: handle
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 157,
							columnNumber: 13
						}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "profile-card__status",
							children: status
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 158,
							columnNumber: 13
						}, void 0)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 156,
						columnNumber: 11
					}, void 0), contactText && /* @__PURE__ */ (void 0)("button", {
						type: "button",
						className: "profile-card__contact",
						onClick: onContactClick,
						children: contactText
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 161,
						columnNumber: 13
					}, void 0)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 155,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__glare" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 166,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__shade" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 167,
					columnNumber: 9
				}, void 0),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "profile-card__rim" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 168,
					columnNumber: 9
				}, void 0)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 140,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 139,
		columnNumber: 5
	}, void 0);
};
var ProfileCard_default = (0, import_react.memo)(ProfileCard);
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var lookupFfPlayer = createServerFn({ method: "POST" }).inputValidator((input) => {
	const uid = String(input?.uid ?? "").trim();
	if (!/^\d{8,12}$/.test(uid)) throw new Error("UID must be 8 to 12 digits.");
	return {
		uid,
		name: String(input?.name ?? "").trim().slice(0, 40)
	};
}).handler(createSsrRpc("88d1507dedb78792ccf279c855248960fd8cb958ce227e5790ebb511716f5565"));
var hayato_png_asset_default = {
	version: 1,
	asset_id: "832eae94-b1d2-4d18-8b61-80ca466590ba",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/832eae94-b1d2-4d18-8b61-80ca466590ba/ff-hayato.png",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/832eae94-b1d2-4d18-8b61-80ca466590ba/ff-hayato.png",
	original_filename: "ff-hayato.png",
	size: 62254,
	content_type: "image/png",
	created_at: "2026-11-02T07:35:18Z"
};
var hayato_awakened_webp_asset_default = {
	version: 1,
	asset_id: "da885f3f-a172-479f-81c4-413d69e73ca4",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/da885f3f-a172-479f-81c4-413d69e73ca4/ff-hayato-awakened.webp",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/da885f3f-a172-479f-81c4-413d69e73ca4/ff-hayato-awakened.webp",
	original_filename: "ff-hayato-awakened.webp",
	size: 63290,
	content_type: "image/webp",
	created_at: "2026-11-02T07:35:22Z"
};
var kelly_png_asset_default = {
	version: 1,
	asset_id: "c27ebb5b-3516-4a01-b523-1c1439820ac3",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/c27ebb5b-3516-4a01-b523-1c1439820ac3/ff-kelly.png",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/c27ebb5b-3516-4a01-b523-1c1439820ac3/ff-kelly.png",
	original_filename: "ff-kelly.png",
	size: 52821,
	content_type: "image/png",
	created_at: "2026-11-02T07:35:26Z"
};
var kelly_awakened_webp_asset_default = {
	version: 1,
	asset_id: "e0976e02-01c4-4fc8-901b-e9af06a7927b",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/e0976e02-01c4-4fc8-901b-e9af06a7927b/ff-kelly-awakened.webp",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/e0976e02-01c4-4fc8-901b-e9af06a7927b/ff-kelly-awakened.webp",
	original_filename: "ff-kelly-awakened.webp",
	size: 80212,
	content_type: "image/webp",
	created_at: "2026-11-02T07:35:31Z"
};
var moco_png_asset_default = {
	version: 1,
	asset_id: "1c5dea17-1634-48fe-b4af-439817ad79f9",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/1c5dea17-1634-48fe-b4af-439817ad79f9/ff-moco.png",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/1c5dea17-1634-48fe-b4af-439817ad79f9/ff-moco.png",
	original_filename: "ff-moco.png",
	size: 60999,
	content_type: "image/png",
	created_at: "2026-11-02T07:35:35Z"
};
var moco_awakened_webp_asset_default = {
	version: 1,
	asset_id: "b741d358-c746-432a-9f15-ba41e7b26baa",
	project_id: "5db472fc-ec74-49c0-a264-63e2c6811059",
	url: "/__l5e/assets-v1/b741d358-c746-432a-9f15-ba41e7b26baa/ff-moco-awakened.webp",
	r2_key: "a/v1/5db472fc-ec74-49c0-a264-63e2c6811059/b741d358-c746-432a-9f15-ba41e7b26baa/ff-moco-awakened.webp",
	original_filename: "ff-moco-awakened.webp",
	size: 67906,
	content_type: "image/webp",
	created_at: "2026-11-02T07:35:40Z"
};
var _jsxFileName$1 = "/app/applet/src/components/PlayerCardSection.tsx";
var CHARACTER_ROTATION = {
	female: [
		{
			src: kelly_png_asset_default.url,
			label: "Kelly"
		},
		{
			src: moco_awakened_webp_asset_default.url,
			label: "Awakened Moco"
		},
		{
			src: kelly_awakened_webp_asset_default.url,
			label: "Awakened Kelly"
		},
		{
			src: moco_png_asset_default.url,
			label: "Moco"
		}
	],
	male: [{
		src: hayato_png_asset_default.url,
		label: "Hayato"
	}, {
		src: hayato_awakened_webp_asset_default.url,
		label: "Awakened Hayato"
	}]
};
function PlayerCardSection() {
	const lookup = useServerFn(lookupFfPlayer);
	const [uid, setUid] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [askName, setAskName] = (0, import_react.useState)(false);
	const [idx, setIdx] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const found = result?.ok ? result : null;
	const gender = found?.gender ?? (idx % 2 ? "female" : "male");
	const chars = CHARACTER_ROTATION[gender];
	const char = chars[(found ? idx : Math.floor(idx / 2)) % chars.length];
	(0, import_react.useEffect)(() => {
		const t = setInterval(() => setIdx((i) => i + 1), 4e3);
		return () => clearInterval(t);
	}, []);
	const submit = async (e) => {
		e.preventDefault();
		if (!/^\d{8,12}$/.test(uid)) {
			setResult({
				ok: false,
				error: "UID must be 8 to 12 digits."
			});
			return;
		}
		setLoading(true);
		setResult(null);
		try {
			const r = await lookup({ data: {
				uid,
				name: askName ? name : void 0
			} });
			setResult(r);
			if (!r.ok && r.needsName) setAskName(true);
			if (r.ok) setIdx(0);
		} catch {
			setResult({
				ok: false,
				error: "Lookup failed. Try again."
			});
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "player-card",
		className: "relative pt-12 pb-20 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "container mx-auto grid items-center gap-12 px-4 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary",
					children: "Player card"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 69,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "font-display text-4xl font-bold text-foreground md:text-5xl",
					children: "Drop your UID. Get your card."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 70,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-4 max-w-md text-muted-foreground",
					children: "Enter your Free Fire UID. We grab your in-game name and pick your squad character from your tag. Flex it with the squad."
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 71,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: submit,
					className: "mt-8 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
							htmlFor: "ff-uid",
							className: "text-sm font-medium text-foreground",
							children: "Free Fire UID"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 76,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								id: "ff-uid",
								inputMode: "numeric",
								maxLength: 12,
								value: uid,
								onChange: (e) => setUid(e.target.value.replace(/\D/g, "")),
								placeholder: "e.g. 1234567890",
								className: "h-12 min-w-0 flex-1 rounded-xl border border-border bg-card px-4 text-foreground outline-none focus:border-primary"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 78,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "submit",
								disabled: loading || askName && !name.trim(),
								className: "h-12 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition active:scale-95 disabled:opacity-60",
								children: loading ? "Scanning…" : askName ? "Build" : "Find"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 87,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 77,
							columnNumber: 13
						}, this),
						askName && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (void 0)("label", {
								htmlFor: "ff-name",
								className: "text-sm font-medium text-foreground",
								children: "In-game name"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 98,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("input", {
								id: "ff-name",
								maxLength: 40,
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "Your IGN",
								className: "h-12 w-full rounded-xl border border-border bg-card px-4 text-foreground outline-none focus:border-primary"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 99,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 97,
							columnNumber: 15
						}, this),
						result && !result.ok && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "text-sm text-muted-foreground",
							children: result.error
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 110,
							columnNumber: 38
						}, this),
						found && /* @__PURE__ */ (void 0)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Squad pick: ",
								/* @__PURE__ */ (void 0)("span", {
									className: "text-foreground",
									children: gender === "female" ? "Kelly & Moco" : "Hayato"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 113,
									columnNumber: 29
								}, this),
								", read from your tag."
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 112,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 75,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 68,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProfileCard_default, {
					avatarUrl: char.src,
					name: found?.nickname ?? "Your IGN",
					title: found ? `${found.level ? `Level ${found.level} · ` : ""}${found.region ?? "IND"}` : `${char.label} · VeloRix`,
					handle: found ? `UID ${found.uid}` : "UID ••••••••",
					status: found ? char.label : "Waiting for UID",
					statusColor: found ? "#22c55e" : "#e11d48",
					contactText: found ? "Join a room" : void 0,
					onContactClick: () => {
						window.location.href = "/download";
					}
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 120,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 119,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 67,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 66,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/pages/Index.tsx";
var Index = () => {
	useExternalLinkSound();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-background overflow-x-clip relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: "#main-content",
				className: "skip-link",
				children: "Skip to main content"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "global-bottom-glow",
				"aria-hidden": "true"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Navbar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				id: "main-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeroSection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PartnersRow, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FeaturesSection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AppGallerySection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FrameParallax, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlayerCardSection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HowItWorksSection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SocialProofBadges, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlayerVoices, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FAQSection, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 17
					}, void 0) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 9
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DownloadCTA, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 9
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Footer, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 46,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackToTop, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GradualBlurMemo, {
				target: "page",
				position: "bottom",
				height: "4.5rem",
				strength: 1.8,
				divCount: 5,
				curve: "ease-out",
				opacity: .9
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, void 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, void 0);
};
var SplitComponent = Index;
//#endregion
export { SplitComponent as component };
