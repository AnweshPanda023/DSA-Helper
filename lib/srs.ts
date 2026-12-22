import { addDays, type DateKey } from "./date";

/**
 * Spaced-repetition rules.
 *
 * Deliberately simple and fixed (as requested):
 *   Forgot → 1 day · Hard → 3 days · Good → 7 days · Easy → 21 days
 */

export type Rating = "forgot" | "hard" | "good" | "easy";

export const RATINGS: Rating[] = ["forgot", "hard", "good", "easy"];

export interface RatingMeta {
  label: string;
  days: number;
  description: string;
  /** Tailwind classes for the button / badge. */
  className: string;
}

export const RATING_META: Record<Rating, RatingMeta> = {
  forgot: {
    label: "Forgot",
    days: 1,
    description: "Couldn't recall the approach",
    className: "border-hard/40 text-hard hover:bg-hard/10",
  },
  hard: {
    label: "Hard",
    days: 3,
    description: "Got there, but it was a struggle",
    className: "border-struggled/40 text-struggled hover:bg-struggled/10",
  },
  good: {
    label: "Good",
    days: 7,
    description: "Solved it with some thought",
    className: "border-medium/40 text-medium hover:bg-medium/10",
  },
  easy: {
    label: "Easy",
    days: 21,
    description: "Instant — I own this pattern",
    className: "border-mastered/40 text-mastered hover:bg-mastered/10",
  },
};

export type Status = "unseen" | "struggled" | "mastered";

/** forgot/hard → struggled; good/easy → mastered; never rated → unseen. */
export function statusFromRating(rating: Rating | null): Status {
  if (rating === null) return "unseen";
  return rating === "forgot" || rating === "hard" ? "struggled" : "mastered";
}

export function nextDueDate(rating: Rating, today: DateKey): DateKey {
  return addDays(today, RATING_META[rating].days);
}

export function isDue(dueDate: DateKey | null, today: DateKey): boolean {
  return dueDate !== null && dueDate <= today;
}
