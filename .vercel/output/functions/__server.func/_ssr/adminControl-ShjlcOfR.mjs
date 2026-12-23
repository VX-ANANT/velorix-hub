import { t as supabase } from "./client-DpH_OuKl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/adminControl-ShjlcOfR.js
var DEFAULT_MAINTENANCE_MESSAGE = "Arena upgrade in progress. Hold tight — the squad will be back shortly.";
var normalizeMaintenance = (value) => {
	const data = value ?? {};
	return {
		enabled: Boolean(data.enabled),
		message: String(data.message || "Arena upgrade in progress. Hold tight — the squad will be back shortly.")
	};
};
var REQUEST_TIMEOUT_MS = 1e4;
var withTimeout = async (promise, message = "Backend is still waking up. Try again in a minute.") => {
	let timer;
	const timeout = new Promise((_, reject) => {
		timer = setTimeout(() => reject(new Error(message)), REQUEST_TIMEOUT_MS);
	});
	try {
		return await Promise.race([promise, timeout]);
	} finally {
		if (timer) clearTimeout(timer);
	}
};
var ADMIN_SESSION_KEY = "vx-admin-session";
var isSessionExpired = (err) => err instanceof Error && /session expired/i.test(err.message);
var adminControl = async (body) => {
	const { data, error } = await withTimeout(supabase.functions.invoke("admin-control", { body }), "Admin backend is still starting. Wait 1 minute and try again.");
	const payload = data;
	if (payload?.error) {
		if (/session expired/i.test(payload.error)) sessionStorage.removeItem(ADMIN_SESSION_KEY);
		throw new Error(payload.error);
	}
	if (error) throw new Error(error.message || "Admin request failed");
	if (!payload) throw new Error("Admin request failed");
	return payload;
};
var publicDb = supabase;
//#endregion
export { publicDb as a, normalizeMaintenance as i, adminControl as n, withTimeout as o, isSessionExpired as r, DEFAULT_MAINTENANCE_MESSAGE as t };
