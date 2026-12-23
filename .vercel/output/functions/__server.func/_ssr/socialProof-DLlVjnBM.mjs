import { o as publicDb, r as isBackendEnabled, s as withTimeout } from "./adminControl-CbHMYdG8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/socialProof-DLlVjnBM.js
var SOCIAL_PROOF_KEY = "social_proof";
/**
* Conservative starting values. The owner edits these from the control panel —
* nothing here is invented traffic, it is a placeholder the admin overrides.
*/
var DEFAULT_SOCIAL_PROOF = {
	rating: 0,
	reviews: 0,
	tournamentsHosted: 0,
	payoutsSent: 0,
	testimonials: []
};
var num = (value, fallback = 0) => {
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
};
var normalizeSocialProof = (value) => {
	const data = value ?? {};
	const testimonials = Array.isArray(data.testimonials) ? data.testimonials : [];
	return {
		rating: Math.min(5, num(data.rating)),
		reviews: Math.round(num(data.reviews)),
		tournamentsHosted: Math.round(num(data.tournamentsHosted)),
		payoutsSent: Math.round(num(data.payoutsSent)),
		testimonials: testimonials.map((item) => ({
			name: String(item?.name ?? "").trim(),
			handle: String(item?.handle ?? "").trim(),
			quote: String(item?.quote ?? "").trim()
		})).filter((item) => item.quote.length > 0).slice(0, 6)
	};
};
var fetchSocialProof = async () => {
	if (!isBackendEnabled) return DEFAULT_SOCIAL_PROOF;
	return normalizeSocialProof((await withTimeout(publicDb.from("site_settings").select("value").eq("key", SOCIAL_PROOF_KEY).maybeSingle(), "Social proof took too long to load.").catch(() => null))?.data?.value);
};
//#endregion
export { normalizeSocialProof as i, SOCIAL_PROOF_KEY as n, fetchSocialProof as r, DEFAULT_SOCIAL_PROOF as t };
