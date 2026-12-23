import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ffPlayer.functions-Devy0Ep4.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var hits = /* @__PURE__ */ new Map();
function throttle() {
	const now = Date.now();
	const recent = (hits.get("g") ?? []).filter((t) => now - t < 6e4);
	if (recent.length > 60) return false;
	recent.push(now);
	hits.set("g", recent);
	return true;
}
function guessGenderFromName(name) {
	const n = name.toLowerCase();
	return /(queen|girl|angel|princess|miss|lady|doll|babe|baby|kitty|cutie|riya|priya|diya|pooja|neha|anjali|sneha|kajal|simran|khushi|kelly|moco|her\b|she\b|✿|♡|❀|🌸|💗)/.test(n) ? "female" : "male";
}
async function aiGender(name) {
	const key = process.env.LOVABLE_API_KEY;
	if (!key) return guessGenderFromName(name);
	try {
		const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
			method: "POST",
			headers: {
				"Lovable-API-Key": key,
				"Content-Type": "application/json",
				"X-Lovable-AIG-SDK": "fetch"
			},
			body: JSON.stringify({
				model: "openai/gpt-6-astra",
				stream: true,
				store: false,
				reasoning: { effort: "low" },
				instructions: "You read a Free Fire gamer tag (may use fancy unicode letters) and guess whether the player is more likely female or male. Reply with exactly one word: female or male.",
				input: name
			})
		});
		if (!res.ok || !res.body) return guessGenderFromName(name);
		const reader = res.body.getReader();
		const dec = new TextDecoder();
		let buf = "";
		let out = "";
		for (;;) {
			const { done, value } = await reader.read();
			if (done) break;
			buf += dec.decode(value, { stream: true });
			const lines = buf.split("\n");
			buf = lines.pop() ?? "";
			for (const l of lines) {
				if (!l.startsWith("data:")) continue;
				try {
					const ev = JSON.parse(l.slice(5).trim());
					if (ev.type === "response.output_text.delta") out += ev.delta ?? "";
				} catch {}
			}
		}
		out = out.toLowerCase();
		return out.includes("female") ? "female" : out.includes("male") ? "male" : guessGenderFromName(name);
	} catch {
		return guessGenderFromName(name);
	}
}
async function fetchNickname(uid) {
	const attempts = [];
	const custom = process.env.FF_INFO_API_URL;
	if (custom) attempts.push({
		url: `${custom}${custom.includes("?") ? "&" : "?"}region=IND&uid=${uid}`,
		headers: {}
	});
	const communityKey = process.env.FFCOMMUNITY_API_KEY;
	if (communityKey) attempts.push({
		url: `https://developers.freefirecommunity.com/api/v1/info?region=ind&uid=${uid}`,
		headers: {
			"x-api-key": communityKey,
			"User-Agent": "VeloRixTournaments"
		}
	});
	for (const a of attempts) try {
		const res = await fetch(a.url, {
			headers: a.headers,
			signal: AbortSignal.timeout(8e3)
		});
		if (!res.ok) continue;
		const json = await res.json();
		const b = json?.basicInfo ?? json?.AccountInfo ?? json?.data ?? json;
		const nickname = b?.nickname ?? b?.AccountName ?? b?.name;
		if (nickname) return {
			nickname: String(nickname).slice(0, 40),
			level: Number(b?.level ?? b?.AccountLevel) || null,
			region: b?.region ?? b?.AccountRegion ?? "IND"
		};
	} catch {}
	return null;
}
var lookupFfPlayer_createServerFn_handler = createServerRpc({
	id: "88d1507dedb78792ccf279c855248960fd8cb958ce227e5790ebb511716f5565",
	name: "lookupFfPlayer",
	filename: "src/lib/ffPlayer.functions.ts"
}, (opts) => lookupFfPlayer.__executeServer(opts));
var lookupFfPlayer = createServerFn({ method: "POST" }).inputValidator((input) => {
	const uid = String(input?.uid ?? "").trim();
	if (!/^\d{8,12}$/.test(uid)) throw new Error("UID must be 8 to 12 digits.");
	return {
		uid,
		name: String(input?.name ?? "").trim().slice(0, 40)
	};
}).handler(lookupFfPlayer_createServerFn_handler, async ({ data }) => {
	if (!throttle()) return {
		ok: false,
		error: "Too many lookups. Try again in a minute."
	};
	const found = await fetchNickname(data.uid);
	const nickname = found?.nickname ?? data.name;
	if (!nickname) return {
		ok: false,
		needsName: true,
		error: "Garena's servers didn't answer right now. Type your in-game name below and we'll build your card anyway."
	};
	const gender = await aiGender(nickname);
	return {
		ok: true,
		uid: data.uid,
		nickname,
		level: found?.level ?? null,
		region: found?.region ?? "IND",
		gender
	};
});
//#endregion
export { lookupFfPlayer_createServerFn_handler };
