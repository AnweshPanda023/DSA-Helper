"use client";

import { useCallback, useSyncExternalStore } from "react";

const HASH_EVENT = "patternforge:hash";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(HASH_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(HASH_EVENT, onChange);
  };
}

function getSnapshot(): string {
  return decodeURIComponent(window.location.hash.slice(1));
}

/**
 * The current URL fragment (without "#") as external state, plus a setter that
 * updates it without adding history entries. Lets a statically exported page
 * keep its selection in the URL (shareable, back/forward-safe).
 */
export function useHash(): [string, (next: string) => void] {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => "");
  const setHash = useCallback((next: string) => {
    window.history.replaceState(window.history.state, "", `#${encodeURIComponent(next)}`);
    window.dispatchEvent(new Event(HASH_EVENT));
  }, []);
  return [hash, setHash];
}
