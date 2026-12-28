import { describe, expect, it, vi } from "vitest";
import {
  CHUNK_RECOVERY_WINDOW_MS,
  recoverFromChunkPreloadError,
} from "../src/lib/chunk-recovery";

function createStorage(): Pick<Storage, "getItem" | "setItem"> {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

describe("dynamic route chunk recovery", () => {
  it("reloads once after a failed route chunk", () => {
    const storage = createStorage();
    const event = { preventDefault: vi.fn() };
    const reload = vi.fn();

    expect(recoverFromChunkPreloadError(event, "/about", storage, reload, 1_000)).toBe(true);
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("does not loop when the same route chunk fails again after reload", () => {
    const storage = createStorage();
    const firstEvent = { preventDefault: vi.fn() };
    const secondEvent = { preventDefault: vi.fn() };
    const reload = vi.fn();

    recoverFromChunkPreloadError(firstEvent, "/about", storage, reload, 1_000);

    expect(recoverFromChunkPreloadError(secondEvent, "/about", storage, reload, 2_000)).toBe(false);
    expect(secondEvent.preventDefault).not.toHaveBeenCalled();
    expect(reload).toHaveBeenCalledOnce();
  });

  it("allows retry after the cooldown or for another route", () => {
    const storage = createStorage();
    const reload = vi.fn();

    recoverFromChunkPreloadError({ preventDefault: vi.fn() }, "/about", storage, reload, 1_000);

    expect(
      recoverFromChunkPreloadError(
        { preventDefault: vi.fn() },
        "/about",
        storage,
        reload,
        1_000 + CHUNK_RECOVERY_WINDOW_MS,
      ),
    ).toBe(true);
    expect(recoverFromChunkPreloadError({ preventDefault: vi.fn() }, "/contact", storage, reload, 2_000)).toBe(true);
    expect(reload).toHaveBeenCalledTimes(3);
  });

  it("leaves normal error handling intact when session storage fails", () => {
    const storage = {
      getItem: () => {
        throw new Error("storage unavailable");
      },
      setItem: vi.fn(),
    };
    const event = { preventDefault: vi.fn() };
    const reload = vi.fn();

    expect(recoverFromChunkPreloadError(event, "/about", storage, reload)).toBe(false);
    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });
});