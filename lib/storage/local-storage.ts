import { EMPTY_STATE, type ProgressState, type ProgressStorage } from "./types";

export const STORAGE_KEY = "dsa-playground:progress:v1";

/** Defensive parse: never let corrupted storage crash the app. */
export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return EMPTY_STATE;
  try {
    const data = JSON.parse(raw) as Partial<ProgressState>;
    if (data && data.version === 1 && data.problems && typeof data.problems === "object") {
      return { version: 1, problems: data.problems };
    }
  } catch {
    /* fall through */
  }
  return EMPTY_STATE;
}

export const localStorageAdapter: ProgressStorage = {
  async load() {
    if (typeof window === "undefined") return EMPTY_STATE;
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  },

  async save(state) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Quota exceeded or storage disabled (private mode) — keep working in memory.
      console.warn("[dsa-playground] Could not persist progress", err);
    }
  },

  subscribe(onExternalChange) {
    if (typeof window === "undefined") return () => {};
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) onExternalChange();
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  },
};
