import type { DateKey } from "../date";
import type { Rating } from "../srs";

/* ------------------------------------------------------------------ */
/*  Persisted data model                                               */
/*  Shaped like database rows so it can be moved to a backend later.   */
/* ------------------------------------------------------------------ */

export interface ReviewEntry {
  /** ISO timestamp */
  at: string;
  rating: Rating;
}

/** One row per problem the user has touched (≈ a `problem_progress` table). */
export interface ProblemProgress {
  slug: string;
  lastRating: Rating | null;
  /** Local calendar day the next review is due. */
  dueDate: DateKey | null;
  reviewCount: number;
  history: ReviewEntry[];
  notes: string;
  /** ISO timestamp of the last change. */
  updatedAt: string;
}

export interface ProgressState {
  version: 1;
  problems: Record<string, ProblemProgress>;
}

export const EMPTY_STATE: ProgressState = Object.freeze({
  version: 1,
  problems: Object.freeze({}),
}) as ProgressState;

/**
 * Storage adapter contract.
 *
 * The app only talks to this interface. To move to a database, implement it
 * with fetch/ORM calls (e.g. `GET/PUT /api/progress`) and register it with
 * `configureStorage()` in `lib/progress/store.ts`. Nothing else needs to change.
 */
export interface ProgressStorage {
  load(): Promise<ProgressState>;
  save(state: ProgressState): Promise<void>;
  /** Optional: notify when another tab/device changed the data. */
  subscribe?(onExternalChange: () => void): () => void;
}
