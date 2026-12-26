export const CLI_VERSION = "0.1.0";
export const DEFAULT_BASE_URL = "https://velorix-esports.tech/api/v1";
const SLUG_RE = /^[a-z0-9-]{1,120}$/;

export const HELP_TEXT = `velorix v${CLI_VERSION} — VeloRix Tournaments public API CLI

Usage:
  velorix info                          Show API index and available operations
  velorix status                        Check whether VeloRix is live or in maintenance
  velorix apk                           Show the active Android APK release metadata
  velorix pages list [options]          List published tournament & policy pages
  velorix pages get <slug>              Fetch full markdown content for one page

Options:
  --limit <1-100>     Max pages to return for 'pages list' (default: 50)
  --offset <>=0>      Offset for 'pages list' (default: 0)
  --q <text>          Filter pages by title fragment (1-80 chars)
  --base-url <url>    Override API base URL (default: ${DEFAULT_BASE_URL})
  --json              Emit raw JSON output (default for scripting)
  -h, --help          Show this help message
  -v, --version       Show CLI version
`;

/**
 * Parses CLI argv into structured command + options without external deps.
 */
export function parseArgs(argv) {
  const positionals = [];
  const options = {
    json: false,
    help: false,
    version: false,
    baseUrl: DEFAULT_BASE_URL,
    limit: undefined,
    offset: undefined,
    q: undefined,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "-h" || token === "--help") {
      options.help = true;
    } else if (token === "-v" || token === "--version") {
      options.version = true;
    } else if (token === "--json") {
      options.json = true;
    } else if (token === "--base-url" || token === "--limit" || token === "--offset" || token === "--q") {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith("-")) {
        return { error: `Missing value for option ${token}` };
      }
      i += 1;
      if (token === "--base-url") options.baseUrl = value;
      if (token === "--limit") options.limit = value;
      if (token === "--offset") options.offset = value;
      if (token === "--q") options.q = value;
    } else if (token.startsWith("-")) {
      return { error: `Unknown option: ${token}` };
    } else {
      positionals.push(token);
    }
  }

  return { positionals, options };
}

function validateBaseUrl(raw) {
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }
  return raw.replace(/\/+$/, "");
}

function formatHuman(command, payload) {
  if (command === "status" && payload && typeof payload === "object") {
    return `Status: ${payload.status ?? "unknown"}\n${payload.message ?? ""}`.trim();
  }
  if (command === "apk" && payload && typeof payload === "object") {
    const parts = [
      `Version: ${payload.version ?? "unknown"}`,
      payload.file_size ? `Size: ${(Number(payload.file_size) / 1_000_000).toFixed(2)} MB` : null,
      payload.file_path ? `File: ${payload.file_path}` : null,
      payload.changelog ? `\n${payload.changelog}` : null,
    ].filter(Boolean);
    return parts.join("\n");
  }
  if (command === "pages:get" && payload && typeof payload === "object") {
    return `# ${payload.title ?? payload.slug ?? ""}\n\n${payload.subtitle ?? ""}\n\n${payload.content ?? ""}`.trim();
  }
  if (command === "pages:list" && payload && typeof payload === "object") {
    const items = Array.isArray(payload.items)
      ? payload.items
      : Array.isArray(payload.pages)
        ? payload.pages
        : [];
    if (items.length === 0) return "No published pages found.";
    return items.map((p) => `- ${p.slug}: ${p.title}${p.subtitle ? ` — ${p.subtitle}` : ""}`).join("\n");
  }
  return JSON.stringify(payload, null, 2);
}

/**
 * Executes the VeloRix CLI with injectable fetch/streams for deterministic tests.
 */
export async function runCli(
  argv,
  {
    fetchImpl = fetch,
    stdout = (line) => process.stdout.write(`${line}\n`),
    stderr = (line) => process.stderr.write(`${line}\n`),
  } = {},
) {
  const parsed = parseArgs(argv);
  if (parsed.error) {
    stderr(`Error: ${parsed.error}`);
    return 2;
  }

  const { positionals, options } = parsed;
  if (options.version) {
    stdout(CLI_VERSION);
    return 0;
  }
  if (options.help || positionals.length === 0) {
    stdout(HELP_TEXT.trimEnd());
    return 0;
  }

  const baseUrl = validateBaseUrl(options.baseUrl);
  if (!baseUrl) {
    stderr("Error: --base-url must be a valid http:// or https:// URL.");
    return 2;
  }

  const [cmd, sub, arg] = positionals;
  let endpoint = "";
  let formatKey = cmd;

  if (cmd === "info") {
    endpoint = `${baseUrl}`;
  } else if (cmd === "status") {
    endpoint = `${baseUrl}/status`;
  } else if (cmd === "apk") {
    endpoint = `${baseUrl}/apk/active`;
  } else if (cmd === "pages" && sub === "list") {
    formatKey = "pages:list";
    const params = new URLSearchParams();
    if (options.limit !== undefined) {
      const limit = Number(options.limit);
      if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        stderr("Error: --limit must be an integer between 1 and 100.");
        return 2;
      }
      params.set("limit", String(limit));
    }
    if (options.offset !== undefined) {
      const offset = Number(options.offset);
      if (!Number.isInteger(offset) || offset < 0) {
        stderr("Error: --offset must be an integer of 0 or more.");
        return 2;
      }
      params.set("offset", String(offset));
    }
    if (options.q !== undefined) {
      if (options.q.length < 1 || options.q.length > 80) {
        stderr("Error: --q must be 1 to 80 characters.");
        return 2;
      }
      params.set("q", options.q);
    }
    const qs = params.toString();
    endpoint = `${baseUrl}/pages${qs ? `?${qs}` : ""}`;
  } else if (cmd === "pages" && sub === "get") {
    formatKey = "pages:get";
    const slug = (arg ?? "").trim().toLowerCase();
    if (!SLUG_RE.test(slug)) {
      stderr("Error: 'pages get <slug>' requires a lowercase slug (letters, digits, hyphens).");
      return 2;
    }
    endpoint = `${baseUrl}/pages/${encodeURIComponent(slug)}`;
  } else {
    stderr(`Error: Unknown command '${positionals.join(" ")}'. Run 'velorix --help'.`);
    return 2;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetchImpl(endpoint, {
      method: "GET",
      headers: {
        accept: "application/json",
        "user-agent": `velorix-cli/${CLI_VERSION}`,
      },
      signal: controller.signal,
    });
    const text = await res.text();
    let body;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = { raw: text };
    }

    if (!res.ok) {
      if (options.json) {
        stderr(JSON.stringify(body, null, 2));
      } else {
        const msg =
          body?.error?.message ?? body?.detail ?? `Request failed with HTTP ${res.status}`;
        const hint = body?.error?.hint ? `\nHint: ${body.error.hint}` : "";
        stderr(`Error (HTTP ${res.status}): ${msg}${hint}`);
      }
      return 1;
    }

    if (options.json) {
      stdout(JSON.stringify(body, null, 2));
    } else {
      stdout(formatHuman(formatKey, body));
    }
    return 0;
  } catch (err) {
    stderr(`Error: ${err instanceof Error ? err.message : "Network request failed."}`);
    return 1;
  } finally {
    clearTimeout(timeout);
  }
}
