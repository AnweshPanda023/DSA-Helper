"use client";

import { useSyncExternalStore } from "react";
import { todayKey } from "../date";
import { nextDueDate, type Rating } from "../srs";
import { localStorageAdapter, parseProgress } from "../storage/local-storage";
import {
  EMPTY_STATE,
  type ProblemProgress,
  type ProgressState,
  type ProgressStorage,
} from "../storage/types";

/**
 * Tiny external store: in-memory state, write-through to a `ProgressStorage`.
 * React reads it with `useSyncExternalStore`, so every component stays in sync.
 */

interface Snapshot {
  hydrated: boolean;
  data: ProgressState;
}

const SERVER_SNAPSHOT: Snapshot = { hydrated: false, data: EMPTY_STATE };

let storage: ProgressStorage = localStorageAdapter;
let snapshot: Snapshot = SERVER_SNAPSHOT;
let started = false;
let unsubscribeExternal: (() => void) | undefined;
const listeners = new Set<() => void>();

/** Swap the persistence backend (e.g. a REST/DB adapter). Call once at app start. */
export function configureStorage(next: ProgressStorage) {
  storage = next;
  started = false;
  snapshot = SERVER_SNAPSHOT;
  unsubscribeExternal?.();
}

function emit() {
  listeners.forEach((l) => l());
}

function hydrate() {
  void storage.load().then((data) => {
    snapshot = { hydrated: true, data };
    emit();
  });
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  hydrate();
  unsubscribeExternal = storage.subscribe?.(hydrate);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = () => SERVER_SNAPSHOT;

export function useProgress(): Snapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* ------------------------------------------------------------------ */
/*  Mutations                                                          */
/* ------------------------------------------------------------------ */

function commit(next: ProgressState) {
  snapshot = { hydrated: true, data: next };
  emit();
  void storage.save(next);
}

function blank(slug: string): ProblemProgress {
  return {
    slug,
    lastRating: null,
    dueDate: null,
    reviewCount: 0,
    history: [],
    notes: "",
    updatedAt: new Date().toISOString(),
  };
}

function upsert(slug: string, patch: (p: ProblemProgress) => ProblemProgress) {
  const current = snapshot.data.problems[slug] ?? blank(slug);
  const updated = { ...patch(current), updatedAt: new Date().toISOString() };
  commit({ ...snapshot.data, problems: { ...snapshot.data.problems, [slug]: updated } });
}

/** Record a review result and schedule the next one. */
export function rateProblem(slug: string, rating: Rating) {
  upsert(slug, (p) => ({
    ...p,
    lastRating: rating,
    dueDate: nextDueDate(rating, todayKey()),
    reviewCount: p.reviewCount + 1,
    history: [...p.history, { at: new Date().toISOString(), rating }],
  }));
}

export function saveNotes(slug: string, notes: string) {
  const existing = snapshot.data.problems[slug];
  if (!existing && notes === "") return; // don't create rows for empty notes
  if (existing && existing.notes === notes) return;
  upsert(slug, (p) => ({ ...p, notes }));
}

/** Forget everything about one problem. */
export function resetProblem(slug: string) {
  const rest = { ...snapshot.data.problems };
  delete rest[slug];
  commit({ ...snapshot.data, problems: rest });
}

export function resetAll() {
  commit(EMPTY_STATE);
}

export function exportProgress(): string {
  return JSON.stringify(snapshot.data, null, 2);
}

/** Replace all data from an exported JSON string. Returns false if invalid. */
export function importProgress(json: string): boolean {
  const parsed = parseProgress(json);
  if (parsed === EMPTY_STATE) return false;
  commit(parsed);
  return true;
}
