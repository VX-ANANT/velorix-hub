import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/adminControl-CbHMYdG8.js
var UNCONFIGURED_MESSAGE = "Supabase is not configured for this environment.";
function normalizeEnvValue(value) {
	if (typeof value !== "string") return void 0;
	const trimmed = value.trim();
	return trimmed.length > 0 ? trimmed : void 0;
}
function isHttpUrl(value) {
	try {
		const parsed = new URL(value);
		return parsed.protocol === "https:" || parsed.protocol === "http:";
	} catch {
		return false;
	}
}
function resolveSupabaseConfig(viteEnv, runtimeEnv) {
	const url = normalizeEnvValue(viteEnv?.VITE_SUPABASE_URL) ?? normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_URL) ?? normalizeEnvValue(runtimeEnv?.SUPABASE_URL);
	const key = normalizeEnvValue(viteEnv?.VITE_SUPABASE_PUBLISHABLE_KEY) ?? normalizeEnvValue(viteEnv?.VITE_SUPABASE_ANON_KEY) ?? normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_PUBLISHABLE_KEY) ?? normalizeEnvValue(runtimeEnv?.SUPABASE_PUBLISHABLE_KEY) ?? normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_ANON_KEY) ?? normalizeEnvValue(runtimeEnv?.SUPABASE_ANON_KEY);
	if (!url || !key || !isHttpUrl(url)) return null;
	return {
		url,
		key
	};
}
function isSupabaseConfigured(viteEnv, runtimeEnv) {
	return resolveSupabaseConfig(viteEnv, runtimeEnv) !== null;
}
function createNoopQueryBuilder() {
	const errorResult = {
		data: null,
		error: { message: UNCONFIGURED_MESSAGE }
	};
	const builder = {
		then: (onFulfilled, onRejected) => Promise.resolve(errorResult).then(onFulfilled, onRejected),
		catch: (onRejected) => Promise.resolve(errorResult).catch(onRejected),
		finally: (onFinally) => Promise.resolve(errorResult).finally(onFinally)
	};
	for (const method of [
		"select",
		"insert",
		"update",
		"upsert",
		"delete",
		"eq",
		"neq",
		"gt",
		"gte",
		"lt",
		"lte",
		"like",
		"ilike",
		"is",
		"in",
		"contains",
		"order",
		"limit",
		"range",
		"filter",
		"match",
		"single",
		"maybeSingle"
	]) builder[method] = () => builder;
	return builder;
}
function createNoopChannel() {
	const channel = {
		on: () => channel,
		subscribe: (callback) => {
			callback?.("CLOSED");
			return channel;
		},
		unsubscribe: () => Promise.resolve("ok")
	};
	return channel;
}
function createUnconfiguredSupabaseStub() {
	return {
		from: () => createNoopQueryBuilder(),
		rpc: () => Promise.resolve({
			data: null,
			error: { message: UNCONFIGURED_MESSAGE }
		}),
		channel: () => createNoopChannel(),
		getChannels: () => [],
		removeChannel: () => Promise.resolve("ok"),
		removeAllChannels: () => Promise.resolve([]),
		functions: { invoke: () => Promise.resolve({
			data: null,
			error: { message: UNCONFIGURED_MESSAGE }
		}) },
		auth: {
			getSession: () => Promise.resolve({
				data: { session: null },
				error: null
			}),
			getUser: () => Promise.resolve({
				data: { user: null },
				error: null
			}),
			onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => void 0 } } }),
			signOut: () => Promise.resolve({ error: null })
		}
	};
}
function createSafeSupabaseClient(viteEnv, runtimeEnv, storage) {
	const config = resolveSupabaseConfig(viteEnv, runtimeEnv);
	if (!config) return createUnconfiguredSupabaseStub();
	return createClient(config.url, config.key, { auth: {
		storage,
		persistSession: true,
		autoRefreshToken: true
	} });
}
var RESULT = "lovable-preview-auth:result";
function readBrokerReply(data, requestId) {
	if (typeof data !== "object" || data === null) return null;
	if (!("type" in data) || data.type !== RESULT) return null;
	if (!("requestId" in data) || data.requestId !== requestId) return null;
	return {
		ok: "ok" in data && Boolean(data.ok),
		value: "value" in data && typeof data.value === "string" ? data.value : null
	};
}
/** Undefined when the browser blocks storage, so Supabase keeps the session in memory. */
function safeLocalStorage() {
	try {
		const storage = localStorage;
		storage.getItem("__lovable_storage_probe__");
		return storage;
	} catch {
		return;
	}
}
/**
* On a Lovable preview surface, broker the auth session to the editor over
* postMessage so the project's preview surfaces share one login; else localStorage.
*/
function brokeredPreviewStorage() {
	if (typeof window === "undefined") return void 0;
	const host = location.hostname;
	const projectId = [
		"lovableproject.com",
		"lovableproject-dev.com",
		"lovable.app",
		"gpt-eng.com",
		"gptengineer.run"
	].some((z) => host === z || host.endsWith("." + z)) ? (/* @__PURE__ */ new RegExp("^(?:id-preview(?:-[a-z0-9]+)?|project)--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-dev)?(?=\\.|$)", "i")).exec(host)?.[1] ?? (/* @__PURE__ */ new RegExp("^live--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-thr[_-][a-z0-9]+)?(?=\\.|$)", "i")).exec(host)?.[1] ?? (/* @__PURE__ */ new RegExp("^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?=[.-])", "i")).exec(host)?.[1] : void 0;
	const parentWindow = window.parent;
	if (!projectId || !(parentWindow !== null && parentWindow !== window)) return safeLocalStorage();
	const dev = host.endsWith(".lovableproject-dev.com") || host.endsWith(".gpt-eng.com");
	const EDITOR = dev ? /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$|^http:\/\/localhost:3000$/ : /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$/;
	const ancestor = location.ancestorOrigins?.[0] ?? (document.referrer ? new URL(document.referrer).origin : "");
	const editorOrigins = ancestor && EDITOR.test(ancestor) ? [ancestor] : dev ? ["https://lovable.dev", "http://localhost:3000"] : ["https://lovable.dev"];
	const TIMEOUT = 2e3;
	const newId = () => Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
	const request = (type, key, value) => new Promise((resolve) => {
		const requestId = newId();
		let done = false;
		const finish = (reply) => {
			if (done) return;
			done = true;
			clearTimeout(timer);
			window.removeEventListener("message", onMessage);
			resolve(reply);
		};
		const onMessage = (e) => {
			if (e.source !== parentWindow || !editorOrigins.includes(e.origin)) return;
			const reply = readBrokerReply(e.data, requestId);
			if (reply) finish(reply);
		};
		window.addEventListener("message", onMessage);
		const timer = setTimeout(() => {
			finish(null);
		}, TIMEOUT);
		const msg = {
			type,
			requestId,
			projectId,
			key
		};
		if (value !== void 0) msg.value = value;
		for (const origin of editorOrigins) window.parent.postMessage(msg, origin);
	});
	let firstGet = true;
	const RETRY_DELAY = 250;
	const readLocal = (key) => {
		try {
			return localStorage.getItem(key);
		} catch {
			return;
		}
	};
	return {
		getItem: async (key) => {
			const local = readLocal(key);
			let res = await request("lovable-preview-auth:get", key, local ?? void 0);
			if (!res && firstGet) {
				await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
				res = await request("lovable-preview-auth:get", key, local ?? void 0);
			}
			firstGet = false;
			if (res?.ok && res.value !== null) {
				if (res.value === "") {
					if (local !== void 0 && readLocal(key) === local) try {
						localStorage.removeItem(key);
					} catch {}
					return null;
				}
				if (local === null && readLocal(key) === null) try {
					localStorage.setItem(key, res.value);
				} catch {}
				return res.value;
			}
			return readLocal(key) ?? null;
		},
		setItem: (key, value) => {
			try {
				localStorage.setItem(key, value);
			} catch {}
			return request("lovable-preview-auth:set", key, value).then((res) => {
				if (res?.ok && res.value !== null && readLocal(key) === value) try {
					if (res.value === "") localStorage.removeItem(key);
					else localStorage.setItem(key, res.value);
				} catch {}
			});
		},
		removeItem: (key) => {
			const local = readLocal(key);
			try {
				localStorage.removeItem(key);
			} catch {}
			return request("lovable-preview-auth:remove", key, local ?? void 0).then(() => {});
		}
	};
}
var runtimeEnv = typeof process !== "undefined" ? process.env : void 0;
var viteEnv = {
	VITE_SUPABASE_URL: void 0,
	VITE_SUPABASE_PUBLISHABLE_KEY: void 0,
	VITE_SUPABASE_ANON_KEY: void 0
};
var isSupabaseEnabled = isSupabaseConfigured(viteEnv, runtimeEnv);
var supabase = createSafeSupabaseClient(viteEnv, runtimeEnv, brokeredPreviewStorage());
var isBackendEnabled = isSupabaseEnabled;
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
	if (!isBackendEnabled) throw new Error("Standalone mode: no backend database is connected.");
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
export { normalizeMaintenance as a, isSessionExpired as i, adminControl as n, publicDb as o, isBackendEnabled as r, withTimeout as s, DEFAULT_MAINTENANCE_MESSAGE as t };
