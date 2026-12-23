import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  createSafeSupabaseClient,
  isSupabaseConfigured,
  resolveSupabaseConfig,
} from "@/lib/supabase-safe";

describe("supabase-safe", () => {
  it("returns null when env vars are missing, empty, or invalid", () => {
    expect(resolveSupabaseConfig({}, {})).toBeNull();
    expect(
      resolveSupabaseConfig(
        { VITE_SUPABASE_URL: "   ", VITE_SUPABASE_PUBLISHABLE_KEY: "anon-key" },
        {},
      ),
    ).toBeNull();
    expect(
      resolveSupabaseConfig(
        {
          VITE_SUPABASE_URL: "not-a-url",
          VITE_SUPABASE_PUBLISHABLE_KEY: "anon-key",
        },
        {},
      ),
    ).toBeNull();
    expect(
      resolveSupabaseConfig(
        {
          VITE_SUPABASE_URL: "https://example.supabase.co",
          VITE_SUPABASE_PUBLISHABLE_KEY: "",
        },
        {},
      ),
    ).toBeNull();
  });

  it("prefers Vite env vars and falls back to server runtime env vars", () => {
    expect(
      resolveSupabaseConfig(
        {
          VITE_SUPABASE_URL: "https://vite.supabase.co",
          VITE_SUPABASE_PUBLISHABLE_KEY: "vite-key",
        },
        {
          SUPABASE_URL: "https://runtime.supabase.co",
          SUPABASE_PUBLISHABLE_KEY: "runtime-key",
        },
      ),
    ).toEqual({
      url: "https://vite.supabase.co",
      key: "vite-key",
    });

    expect(
      resolveSupabaseConfig(
        {},
        {
          SUPABASE_URL: "https://runtime.supabase.co",
          SUPABASE_ANON_KEY: "runtime-anon",
        },
      ),
    ).toEqual({
      url: "https://runtime.supabase.co",
      key: "runtime-anon",
    });
  });

  it("returns a non-throwing stub client when unconfigured", async () => {
    const client = createSafeSupabaseClient({}, {});

    const maybeRow = await client
      .from("site_config")
      .select("value")
      .eq("key", "maintenance")
      .maybeSingle();
    expect(maybeRow.data).toBeNull();
    expect(maybeRow.error?.message).toMatch(/not configured/i);

    const limited = await client.from("site_config").select("key").limit(1);
    expect(limited.data).toBeNull();
    expect(limited.error?.message).toMatch(/not configured/i);

    const invoked = await client.functions.invoke("admin-control", {
      body: { action: "ping" },
    });
    expect(invoked.data).toBeNull();
    expect(invoked.error?.message).toMatch(/not configured/i);

    let channelStatus = "";
    const channel = client
      .channel("vx-maintenance-watch")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_config" },
        () => {},
      )
      .subscribe((status) => {
        channelStatus = status;
      });
    expect(channelStatus).toBe("CLOSED");
    await expect(client.removeChannel(channel)).resolves.toBe("ok");

    const session = await client.auth.getSession();
    expect(session.data.session).toBeNull();
    expect(session.error).toBeNull();
  });

  it("creates a real Supabase client when valid config is present", () => {
    const client = createSafeSupabaseClient(
      {
        VITE_SUPABASE_URL: "https://example.supabase.co",
        VITE_SUPABASE_PUBLISHABLE_KEY:
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test",
      },
      {},
    );
    expect(typeof client.from).toBe("function");
    expect(typeof client.auth.getSession).toBe("function");
    expect(typeof client.functions.invoke).toBe("function");
  });

  it("does not throw when importing @/integrations/supabase/client without env vars", async () => {
    const mod = await import("@/integrations/supabase/client");
    expect(mod.supabase).toBeDefined();
    expect(typeof mod.supabase.from).toBe("function");
    expect(typeof mod.isSupabaseEnabled).toBe("boolean");
  });

  it("reports standalone configuration accurately and guards Status/ConnectivityWatcher", () => {
    expect(isSupabaseConfigured({}, {})).toBe(false);
    expect(
      isSupabaseConfigured(
        {
          VITE_SUPABASE_URL: "https://example.supabase.co",
          VITE_SUPABASE_PUBLISHABLE_KEY: "anon-key",
        },
        {},
      ),
    ).toBe(true);

    const statusSource = readFileSync("src/pages/Status.tsx", "utf8");
    expect(statusSource).not.toContain("supabase");
    expect(statusSource).not.toContain("pvzoeafqfkwfgiiflaol");
    expect(statusSource).toContain("publicRelease.url");

    const watcherSource = readFileSync(
      "src/components/ConnectivityWatcher.tsx",
      "utf8",
    );
    expect(watcherSource).toContain("if (!isBackendEnabled) return;");
  });
});
