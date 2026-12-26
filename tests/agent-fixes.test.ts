import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  appendVaryHeader,
  createMarkdownNotFoundResponse,
  isDocumentPath,
  isOnlyHtml406Body,
  wantsMarkdown,
} from "../src/lib/agent-http";
import { MCP_WELL_KNOWN_MANIFEST } from "../src/lib/mcp/manifest";
import { MCP_TOOLS, handleMcpRequest } from "../src/lib/mcp/streamable-http";
import { parseArgs, runCli } from "../cli/src/cli.mjs";

const root = resolve(__dirname, "..");
const read = (p: string) => readFileSync(resolve(root, p), "utf8");

describe("agent-friendly markdown 404 responses", () => {
  it("detects explicit text/markdown Accept preferences and ?format=md", () => {
    expect(
      wantsMarkdown(
        new Request("https://velorix-esports.tech/missing", {
          headers: { accept: "text/markdown" },
        }),
      ),
    ).toBe(true);
    expect(
      wantsMarkdown(
        new Request("https://velorix-esports.tech/missing", {
          headers: { accept: "text/html;q=0.9, text/markdown;q=1.0" },
        }),
      ),
    ).toBe(true);
    expect(
      wantsMarkdown(
        new Request("https://velorix-esports.tech/missing", {
          headers: { accept: "text/html;q=1.0, text/markdown;q=0.5" },
        }),
      ),
    ).toBe(false);
    expect(
      wantsMarkdown(
        new Request("https://velorix-esports.tech/missing", {
          headers: { accept: "text/markdown;q=0" },
        }),
      ),
    ).toBe(false);
    expect(
      wantsMarkdown(
        new Request("https://velorix-esports.tech/missing?format=md"),
      ),
    ).toBe(true);
    expect(appendVaryHeader("Origin", "Accept, Accept-Encoding")).toBe(
      "Origin, Accept, Accept-Encoding",
    );
    expect(appendVaryHeader("Origin, accept", "Accept, Accept-Encoding")).toBe(
      "Origin, accept, Accept-Encoding",
    );
  });

  it("returns HTTP 404 with Content-Type: text/markdown and recovery links", async () => {
    const res = createMarkdownNotFoundResponse(
      "https://velorix-esports.tech",
      "/__ora-404-probe-test",
    );
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8",
    );
    expect(res.headers.get("vary")).toContain("Accept");
    expect(res.headers.get("link")).toContain("/llms.txt");

    const body = await res.text();
    expect(body.length).toBeGreaterThan(20);
    expect(body).toContain("# 404 Not Found");
    expect(body).toContain("/__ora-404-probe-test");
    expect(body).toContain("/llms.txt");
    expect(body).toContain("/sitemap.xml");
    expect(body).toContain("/developers");

    const headRes = createMarkdownNotFoundResponse(
      "https://velorix-esports.tech",
      "/__ora-404-probe-test",
      "HEAD",
    );
    expect(headRes.status).toBe(404);
    expect(headRes.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8",
    );
    expect(await headRes.text()).toBe("");
  });

  it("sanitizes untrusted path characters in markdown 404 body", async () => {
    const res = createMarkdownNotFoundResponse(
      "https://velorix-esports.tech",
      "/bad`<script>\npath",
    );
    const body = await res.text();
    expect(body).not.toContain("<script>");
    expect(body).not.toContain("`bad`");
  });

  it("recognizes TanStack Start 406 HTML-only rejection bodies", () => {
    expect(
      isOnlyHtml406Body('{"error":"Only HTML requests are supported here"}'),
    ).toBe(true);
    expect(isOnlyHtml406Body('{"error":"other"}')).toBe(false);
    expect(isOnlyHtml406Body("not json")).toBe(false);
    expect(isDocumentPath("/missing")).toBe(true);
    expect(isDocumentPath("/api/v1/status")).toBe(false);
    expect(isDocumentPath("/mcp")).toBe(false);
  });
});

describe("raw HTML content availability and markup hygiene", () => {
  it("renders FAQ answers natively via details/summary so no-JS crawlers read them", () => {
    const faq = read("src/components/FAQSection.tsx");
    expect(faq).toContain("<details");
    expect(faq).toContain("<summary");
    expect(faq).not.toContain("@/components/ui/accordion");
  });

  it("defers non-poster parallax frames until client hydration", () => {
    const parallax = read("src/components/FrameParallax.tsx");
    expect(parallax).toContain("hydrated ? frames : frames.slice(0, 1)");
  });

  it("keeps a single canonical MobileApplication JSON-LD definition across root and index", () => {
    const rootTsx = read("src/routes/__root.tsx");
    const indexTsx = read("src/routes/index.tsx");
    expect(rootTsx).toContain('"@type": "MobileApplication"');
    expect(rootTsx).toContain("featureList:");
    expect(indexTsx).not.toContain('"@type": "MobileApplication"');
  });

  it("uses lightweight native buttons in marquee and gallery dots", () => {
    expect(read("src/components/PartnersRow.tsx")).not.toContain(
      "@/components/ui/button",
    );
    expect(read("src/components/AppGallerySection.tsx")).not.toContain(
      "@/components/ui/button",
    );
  });

  it("keeps HelpCenter answers in raw HTML with sequential h2 headings", () => {
    const help = read("src/pages/HelpCenter.tsx");
    expect(help).toContain("<details");
    expect(help).toContain("<h2 ");
    expect(help).not.toContain("@/components/ui/accordion");
    const contact = read("src/pages/Contact.tsx");
    expect(contact).not.toContain("<h3 ");
  });
});

describe("Streamable HTTP MCP server (zero auth)", () => {
  it("completes initialize handshake without Authorization header", async () => {
    const req = new Request("https://velorix-esports.tech/.well-known/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-06-18",
          capabilities: {},
          clientInfo: { name: "ora-probe", version: "1.0" },
        },
      }),
    });
    const res = await handleMcpRequest(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("mcp-session-id")).toBeTruthy();
    expect(res.headers.get("content-type")).toBe(
      "application/json; charset=utf-8",
    );

    const payload = (await res.json()) as {
      jsonrpc: string;
      id: number;
      result: {
        protocolVersion: string;
        serverInfo: { name: string };
        capabilities: { tools: { listChanged: boolean } };
      };
    };
    expect(payload.jsonrpc).toBe("2.0");
    expect(payload.id).toBe(1);
    expect(payload.result.protocolVersion).toBe("2025-06-18");
    expect(payload.result.serverInfo.name).toBe("velorix-mcp");
    expect(payload.result.capabilities.tools.listChanged).toBe(false);
  });

  it("supports notifications/initialized, ping, DELETE, OPTIONS, and GET 405", async () => {
    const notif = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "notifications/initialized",
        }),
      }),
    );
    expect(notif.status).toBe(202);

    const ping = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" }),
      }),
    );
    expect(ping.status).toBe(200);
    expect(await ping.json()).toEqual({ jsonrpc: "2.0", id: 2, result: {} });

    const del = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", { method: "DELETE" }),
    );
    expect(del.status).toBe(204);

    const opts = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", { method: "OPTIONS" }),
    );
    expect(opts.status).toBe(204);
    expect(opts.headers.get("access-control-allow-origin")).toBe("*");

    const getRes = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", { method: "GET" }),
    );
    expect(getRes.status).toBe(405);
    expect(getRes.headers.get("allow")).toContain("POST");
  });

  it("lists the exact tools advertised in .well-known/mcp", async () => {
    const wellKnown = MCP_WELL_KNOWN_MANIFEST;
    const res = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/list" }),
      }),
    );
    const payload = (await res.json()) as {
      result: { tools: Array<{ name: string }> };
    };
    expect(payload.result.tools.map((t) => t.name).sort()).toEqual(
      wellKnown.tools.map((t: { name: string }) => t.name).sort(),
    );
    expect(MCP_TOOLS).toHaveLength(4);
  });

  it("executes read-only tools with validation and release fallback", async () => {
    const mockFetch: typeof fetch = async (input) => {
      const u = String(input);
      if (u.endsWith("/status")) {
        return new Response(
          JSON.stringify({
            status: "live",
            maintenance: false,
            message: "All systems go.",
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      if (u.endsWith("/apk/active")) {
        return new Response(
          JSON.stringify({ error: { code: "no_active_release" } }),
          {
            status: 404,
            headers: { "content-type": "application/json" },
          },
        );
      }
      if (u.endsWith("/pages")) {
        return new Response(
          JSON.stringify({
            items: [{ slug: "rules", title: "Rules", subtitle: "Play fair" }],
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response("not found", { status: 404 });
    };

    const statusRes = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 4,
          method: "tools/call",
          params: { name: "get_site_status", arguments: {} },
        }),
      }),
      { fetchImpl: mockFetch },
    );
    const statusJson = (await statusRes.json()) as {
      result: { structuredContent: { status: string } };
    };
    expect(statusJson.result.structuredContent.status).toBe("live");

    const apkRes = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 5,
          method: "tools/call",
          params: { name: "get_active_apk", arguments: {} },
        }),
      }),
      { fetchImpl: mockFetch },
    );
    const apkJson = (await apkRes.json()) as {
      result: {
        structuredContent: { apk: { version: string; size_label: string } };
      };
    };
    expect(apkJson.result.structuredContent.apk.version).toBe(
      "V1-0.0-Dev build",
    );
    expect(apkJson.result.structuredContent.apk.size_label).toBe("30.16 MB");

    const badSlugRes = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 6,
          method: "tools/call",
          params: { name: "get_page", arguments: { slug: "../secret" } },
        }),
      }),
      { fetchImpl: mockFetch },
    );
    const badSlugJson = (await badSlugRes.json()) as {
      result: { isError: boolean };
    };
    expect(badSlugJson.result.isError).toBe(true);
  });

  it("handles SSE-only Accept, malformed JSON, unknown methods, and oversized bodies", async () => {
    const sse = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "text/event-stream",
        },
        body: JSON.stringify({ jsonrpc: "2.0", id: 7, method: "ping" }),
      }),
    );
    expect(sse.headers.get("content-type")).toBe(
      "text/event-stream; charset=utf-8",
    );
    expect(await sse.text()).toContain("event: message\ndata: ");

    const badJson = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{nope",
      }),
    );
    expect(badJson.status).toBe(400);
    expect(
      ((await badJson.json()) as { error: { code: number } }).error.code,
    ).toBe(-32700);

    const unknown = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 8, method: "nope/method" }),
      }),
    );
    expect(
      ((await unknown.json()) as { error: { code: number } }).error.code,
    ).toBe(-32601);

    const big = await handleMcpRequest(
      new Request("https://velorix-esports.tech/mcp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "x".repeat(70_000),
      }),
    );
    expect(big.status).toBe(413);
  });
});

describe("@velorix/cli package", () => {
  it("parses flags and validates inputs", () => {
    const parsed = parseArgs(["pages", "list", "--limit", "5", "--json"]);
    expect(parsed.positionals).toEqual(["pages", "list"]);
    expect(parsed.options.limit).toBe("5");
    expect(parsed.options.json).toBe(true);
    expect(parseArgs(["--nope"]).error).toContain("Unknown option");
  });

  it("executes help, version, status, and error flows cleanly", async () => {
    const out: string[] = [];
    const err: string[] = [];
    const mockFetch: typeof fetch = async (input) => {
      if (String(input).endsWith("/status")) {
        return new Response(
          JSON.stringify({ status: "live", message: "VeloRix is live." }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response(
        JSON.stringify({
          error: { message: "Not found", hint: "Try pages list" },
        }),
        { status: 404, headers: { "content-type": "application/json" } },
      );
    };

    expect(
      await runCli(["--help"], {
        stdout: (l) => out.push(l),
        stderr: (l) => err.push(l),
      }),
    ).toBe(0);
    expect(out.join("\n")).toContain("velorix status");

    out.length = 0;
    expect(
      await runCli(["status"], {
        fetchImpl: mockFetch,
        stdout: (l) => out.push(l),
        stderr: (l) => err.push(l),
      }),
    ).toBe(0);
    expect(out.join("\n")).toContain("Status: live");

    expect(
      await runCli(["pages", "get", "../bad"], {
        fetchImpl: mockFetch,
        stdout: (l) => out.push(l),
        stderr: (l) => err.push(l),
      }),
    ).toBe(2);

    expect(
      await runCli(["pages", "get", "missing-slug"], {
        fetchImpl: mockFetch,
        stdout: (l) => out.push(l),
        stderr: (l) => err.push(l),
      }),
    ).toBe(1);
    expect(err.join("\n")).toContain("Not found");

    const pagesOut: string[] = [];
    const pagesFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          pages: [
            { slug: "diwali-cup", title: "Diwali Cup", subtitle: "FF Squad" },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    expect(
      await runCli(["pages", "list"], {
        fetchImpl: pagesFetch,
        stdout: (l) => pagesOut.push(l),
        stderr: (l) => err.push(l),
      }),
    ).toBe(0);
    expect(pagesOut.join("\n")).toContain("diwali-cup");
  });
});
