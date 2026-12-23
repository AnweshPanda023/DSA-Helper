"use client";

import { useEffect, useState } from "react";
import { diffDays, formatDue, todayKey } from "@/lib/date";
import { rateProblem, resetProblem, useProgress } from "@/lib/progress/store";
import { RATING_META, RATINGS, type Rating } from "@/lib/srs";
import { cn, isTypingTarget } from "@/lib/utils";

const KEY_FOR: Record<string, Rating> = { Digit1: "forgot", Digit2: "hard", Digit3: "good", Digit4: "easy" };

interface Props {
  slug: string;
  reviewMode: boolean;
  /** Called after a rating is saved (used to advance a review session). */
  onRated: (rating: Rating) => void;
}

/** Sticky spaced-repetition footer. Sits above the mobile tab bar. */
export function RatingBar({ slug, reviewMode, onRated }: Props) {
  const { data, hydrated } = useProgress();
  const progress = data.problems[slug];
  const [justRated, setJustRated] = useState<Rating | null>(null);
  const today = todayKey();

  function rate(r: Rating) {
    rateProblem(slug, r);
    setJustRated(r);
    onRated(r);
  }

  // Shift + 1..4 (re-bound every render so `rate` never sees stale props)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const r = KEY_FOR[e.code];
      if (r) {
        e.preventDefault();
        rate(r);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const last = progress?.lastRating ?? null;
  const dueDate = progress?.dueDate ?? null;

  let status = reviewMode ? "How well did you recall it?" : "Rate your confidence to schedule a review";
  if (justRated && dueDate) {
    const days = diffDays(today, dueDate);
    status = `Saved: ${RATING_META[justRated].label}. Next review ${days === 1 ? "tomorrow" : `in ${days} days`}.`;
  } else if (hydrated && last && dueDate) {
    status = `Last: ${RATING_META[last].label} · ${formatDue(dueDate, today)}`;
  }

  return (
    <div className="fixed inset-x-0 bottom-(--bottom-nav) z-30 border-t border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto max-w-3xl px-3 pb-2 pt-1.5">
        <div className="mb-1.5 flex items-center justify-between gap-3 text-[11px] text-muted">
          <span role="status" aria-live="polite" className={cn("truncate", justRated && "text-mastered")}>
            {status}
          </span>
          {hydrated && last && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Reset rating, schedule and notes for this problem?")) {
                  resetProblem(slug);
                  setJustRated(null);
                }
              }}
              className="-my-3 min-h-11 shrink-0 px-2 text-subtle underline underline-offset-2 hover:text-hard md:my-0 md:min-h-0"
            >
              Reset
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {RATINGS.map((r) => {
            const meta = RATING_META[r];
            return (
              <button
                key={r}
                type="button"
                onClick={() => rate(r)}
                title={meta.description}
                aria-pressed={last === r}
                className={cn(
                  "flex min-h-11 flex-col items-center justify-center rounded-lg border leading-tight transition active:scale-95",
                  meta.className,
                  last === r && "bg-hover ring-1 ring-current",
                )}
              >
                <span className="text-[13px] font-medium">{meta.label}</span>
                <span className="text-[10px] text-muted">{meta.days}d</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
