export const CHUNK_RECOVERY_WINDOW_MS = 30_000;
const CHUNK_RECOVERY_STORAGE_KEY = "velorix:chunk-recovery-attempt";

type RecoveryStorage = Pick<Storage, "getItem" | "setItem">;

function wasRecentlyRetried(value: unknown, pathname: string, now: number): boolean {
  if (typeof value !== "object" || value === null) return false;
  if (!("pathname" in value) || !("attemptedAt" in value)) return false;

  return (
    value.pathname === pathname &&
    typeof value.attemptedAt === "number" &&
    now - value.attemptedAt < CHUNK_RECOVERY_WINDOW_MS
  );
}

export function recoverFromChunkPreloadError(
  event: Pick<Event, "preventDefault">,
  pathname: string,
  storage: RecoveryStorage,
  reload: () => void,
  now = Date.now(),
): boolean {
  try {
    const previousAttempt = storage.getItem(CHUNK_RECOVERY_STORAGE_KEY);
    if (previousAttempt) {
      try {
        if (wasRecentlyRetried(JSON.parse(previousAttempt) as unknown, pathname, now)) {
          return false;
        }
      } catch {
        // Replace an invalid recovery marker with a fresh attempt.
      }
    }

    storage.setItem(
      CHUNK_RECOVERY_STORAGE_KEY,
      JSON.stringify({ pathname, attemptedAt: now }),
    );
  } catch {
    return false;
  }

  event.preventDefault();
  reload();
  return true;
}