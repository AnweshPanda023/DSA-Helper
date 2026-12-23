"use client";

import { useSyncExternalStore } from "react";
import type { QuizMode } from "@/types/dsa";

export interface QuizRecord {
  /** ISO timestamp. */
  at: string;
  mode: QuizMode | "mixed";
  score: number;
  total: number;
}

export interface QuizStats {
  version: 1;
  /** Consecutive correct answers, carried across sessions. */
  streak: number;
  best: number;
  history: QuizRecord[];
}

const KEY = "dsa-playground:quiz:v1";
const EVENT = "patternforge:quiz";
const EMPTY: QuizStats = { version: 1, streak: 0, best: 0, history: [] };

let cachedRaw: string | null = null;
let cached: QuizStats = EMPTY;
/** Used when storage is unavailable (private mode, quota). */
let memory: string | null = null;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function snapshot(): QuizStats {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = EMPTY;
    try {
      const data = raw ? (JSON.parse(raw) as QuizStats) : null;
      if (data?.version === 1 && Array.isArray(data.history)) cached = data;
    } catch {
      /* corrupted: start fresh */
    }
  }
  return cached;
}

function write(next: QuizStats) {
  memory = JSON.stringify(next);
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    /* keep in memory */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useQuizStats(): QuizStats {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function recordAnswer(correct: boolean) {
  const s = snapshot();
  const streak = correct ? s.streak + 1 : 0;
  write({ ...s, streak, best: Math.max(s.best, streak) });
}

export function recordSession(record: QuizRecord) {
  const s = snapshot();
  write({ ...s, history: [record, ...s.history].slice(0, 20) });
}

export function resetQuizStats() {
  write(EMPTY);
}
