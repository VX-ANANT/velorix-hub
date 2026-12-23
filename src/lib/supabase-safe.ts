import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { PreviewAuthStorage } from "@/integrations/supabase/previewAuthStorage";

export interface SupabaseEnvLike {
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  SUPABASE_ANON_KEY?: string;
}

export interface ResolvedSupabaseConfig {
  url: string;
  key: string;
}

const UNCONFIGURED_MESSAGE = "Supabase is not configured for this environment.";

function normalizeEnvValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function resolveSupabaseConfig(
  viteEnv?: SupabaseEnvLike,
  runtimeEnv?: SupabaseEnvLike,
): ResolvedSupabaseConfig | null {
  const url =
    normalizeEnvValue(viteEnv?.VITE_SUPABASE_URL) ??
    normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_URL) ??
    normalizeEnvValue(runtimeEnv?.SUPABASE_URL);

  const key =
    normalizeEnvValue(viteEnv?.VITE_SUPABASE_PUBLISHABLE_KEY) ??
    normalizeEnvValue(viteEnv?.VITE_SUPABASE_ANON_KEY) ??
    normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_PUBLISHABLE_KEY) ??
    normalizeEnvValue(runtimeEnv?.SUPABASE_PUBLISHABLE_KEY) ??
    normalizeEnvValue(runtimeEnv?.VITE_SUPABASE_ANON_KEY) ??
    normalizeEnvValue(runtimeEnv?.SUPABASE_ANON_KEY);

  if (!url || !key || !isHttpUrl(url)) {
    return null;
  }

  return { url, key };
}

export function isSupabaseConfigured(
  viteEnv?: SupabaseEnvLike,
  runtimeEnv?: SupabaseEnvLike,
): boolean {
  return resolveSupabaseConfig(viteEnv, runtimeEnv) !== null;
}

function createNoopQueryBuilder() {
  const errorResult = { data: null, error: { message: UNCONFIGURED_MESSAGE } };
  const builder: Record<string, unknown> = {
    then: (
      onFulfilled?: ((value: typeof errorResult) => unknown) | null,
      onRejected?: ((reason: unknown) => unknown) | null,
    ) => Promise.resolve(errorResult).then(onFulfilled, onRejected),
    catch: (onRejected?: ((reason: unknown) => unknown) | null) =>
      Promise.resolve(errorResult).catch(onRejected),
    finally: (onFinally?: (() => void) | null) =>
      Promise.resolve(errorResult).finally(onFinally),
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
    "maybeSingle",
  ]) {
    builder[method] = () => builder;
  }

  return builder;
}

function createNoopChannel() {
  const channel: Record<string, unknown> = {
    on: () => channel,
    subscribe: (callback?: (status: string) => void) => {
      callback?.("CLOSED");
      return channel;
    },
    unsubscribe: () => Promise.resolve("ok"),
  };
  return channel;
}

export function createUnconfiguredSupabaseStub(): SupabaseClient<Database> {
  const stub = {
    from: () => createNoopQueryBuilder(),
    rpc: () =>
      Promise.resolve({ data: null, error: { message: UNCONFIGURED_MESSAGE } }),
    channel: () => createNoopChannel(),
    getChannels: () => [],
    removeChannel: () => Promise.resolve("ok"),
    removeAllChannels: () => Promise.resolve([]),
    functions: {
      invoke: () =>
        Promise.resolve({
          data: null,
          error: { message: UNCONFIGURED_MESSAGE },
        }),
    },
    auth: {
      getSession: () =>
        Promise.resolve({ data: { session: null }, error: null }),
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => undefined } },
      }),
      signOut: () => Promise.resolve({ error: null }),
    },
  };

  return stub as unknown as SupabaseClient<Database>;
}

export function createSafeSupabaseClient(
  viteEnv?: SupabaseEnvLike,
  runtimeEnv?: SupabaseEnvLike,
  storage?: PreviewAuthStorage,
): SupabaseClient<Database> {
  const config = resolveSupabaseConfig(viteEnv, runtimeEnv);
  if (!config) {
    return createUnconfiguredSupabaseStub();
  }

  return createClient<Database>(config.url, config.key, {
    auth: {
      storage,
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}
