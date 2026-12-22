"use client";

import { useEffect, useState } from "react";
import { diffDays, formatDue, todayKey } from "@/lib/date";
import { rateProblem, resetProblem, useProgress } from "@/lib/progress/store";
import { RATING_META, RATINGS, type Rating } from "@/lib/srs";
import { cn } from "@/lib/utils";
import { isTypingTarget } from "@/lib/utils";
import { Kbd } from "../ui/badges";

const KEY_FOR: Record<string, Rating> = { Digit1: "forgot", Digit2: "hard", Digit3: "good", Digit4: "easy" };

interface Props {
  slug: string;
  reviewMode: boolean;
  /** Called after a rating is saved (used to advance a review session). */
  onRated: (rating: Rating) => void;
}

export function RatingPanel({ slug, reviewMode, onRated }: Props) {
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

  return (
    <div>
      <h3 className="text-sm font-semibold tracking-tight">
        {reviewMode ? "Review: how well did you recall it?" : "How did it go?"}
      </h3>
      <p className="mt-0.5 text-xs text-muted">Your rating schedules the next review.</p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {RATINGS.map((r, i) => {
          const meta = RATING_META[r];
          const selected = last === r;
          return (
            <button
              key={r}
              type="button"
              onClick={() => rate(r)}
              title={meta.description}
              aria-pressed={selected}
              className={cn(
                "group flex flex-col items-start gap-1 rounded-lg border px-3 py-2.5 text-left transition",
                meta.className,
                selected && "bg-hover ring-1 ring-current",
              )}
            >
              <span className="flex w-full items-center justify-between text-sm font-medium">
                {meta.label}
                <Kbd className="opacity-70">⇧{i + 1}</Kbd>
              </span>
              <span className="text-[11px] text-muted">
                {meta.days === 1 ? "Review in 1 day" : `Review in ${meta.days} days`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 min-h-9 text-xs leading-5 text-muted" role="status" aria-live="polite">
        {justRated && dueDate ? (
          <span className="text-mastered">
            Saved as {RATING_META[justRated].label}. Next review{" "}
            {diffDays(today, dueDate) === 1 ? "tomorrow" : `in ${diffDays(today, dueDate)} days`}.
          </span>
        ) : hydrated && last && dueDate ? (
          <>
            Last rated <span className="text-fg">{RATING_META[last].label}</span> ·{" "}
            <span className={dueDate <= today ? "text-[#c9c0ff]" : undefined}>{formatDue(dueDate, today)}</span> ·{" "}
            {progress.reviewCount} review{progress.reviewCount === 1 ? "" : "s"}
          </>
        ) : (
          "Not rated yet."
        )}
      </div>

      {hydrated && progress && progress.lastRating && (
        <button
          onClick={() => {
            if (window.confirm("Reset rating, schedule and notes for this problem?")) {
              resetProblem(slug);
              setJustRated(null);
            }
          }}
          className="mt-1 text-[11px] text-subtle underline-offset-2 hover:text-hard hover:underline"
        >
          Reset this problem
        </button>
      )}
    </div>
  );
}
