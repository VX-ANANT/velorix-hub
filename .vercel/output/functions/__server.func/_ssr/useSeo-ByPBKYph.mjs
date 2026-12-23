import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/useSeo-ByPBKYph.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var BASE_URL = "https://velorix-esports.tech";
var setMeta = (selector, attr, value, content) => {
	let el = document.head.querySelector(selector);
	if (!el) {
		el = document.createElement("meta");
		el.setAttribute(attr, value);
		document.head.appendChild(el);
	}
	el.setAttribute("content", content);
};
var useSeo = ({ title, description, path, keywords, jsonLd }) => {
	(0, import_react.useEffect)(() => {
		const previousTitle = document.title;
		const url = `${BASE_URL}${path}`;
		document.title = title;
		setMeta("meta[name=\"description\"]", "name", "description", description);
		if (keywords) setMeta("meta[name=\"keywords\"]", "name", "keywords", keywords);
		setMeta("meta[property=\"og:title\"]", "property", "og:title", title);
		setMeta("meta[property=\"og:description\"]", "property", "og:description", description);
		setMeta("meta[property=\"og:url\"]", "property", "og:url", url);
		setMeta("meta[name=\"twitter:title\"]", "name", "twitter:title", title);
		setMeta("meta[name=\"twitter:description\"]", "name", "twitter:description", description);
		const canonical = document.head.querySelector("link[rel=\"canonical\"]") ?? (() => {
			const link = document.createElement("link");
			link.rel = "canonical";
			document.head.appendChild(link);
			return link;
		})();
		const previousCanonical = canonical.href;
		canonical.href = url;
		let script = null;
		if (jsonLd) {
			script = document.createElement("script");
			script.type = "application/ld+json";
			script.dataset.dynamicSeo = "true";
			script.textContent = JSON.stringify(jsonLd);
			document.head.appendChild(script);
		}
		return () => {
			document.title = previousTitle;
			if (previousCanonical) canonical.href = previousCanonical;
			script?.remove();
		};
	}, [
		title,
		description,
		path,
		keywords,
		jsonLd
	]);
};
//#endregion
export { useSeo as t };
