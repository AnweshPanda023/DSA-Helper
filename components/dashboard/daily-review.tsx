"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CATEGORY_BY_ID } from "@/data/categories";
import { diffDays, formatDue } from "@/lib/date";
import { useDueQueue } from "@/lib/progress/hooks";
import { useProgress } from "@/lib/progress/store";
import { RATING_META } from "@/lib/srs";
import { useProblems } from "../problems-provider";
import { DifficultyBadge } from "../ui/badges";
import { ArrowRightIcon, ClockIcon } from "../ui/icons";

const PREVIEW = 6;

export function DailyReview() {
  const { queue, hydrated, today } = useDueQueue();
  const { data } = useProgress();
  const { bySlug } = useProblems();

  // Next upcoming review (for the "all caught up" state)
  const upcoming = useMemo(() => {
    const items = Object.values(data.problems)
      .filter((p) => p.dueDate && p.dueDate > today && bySlug.has(p.slug))
      .sort((a, b) => a.dueDate!.localeCompare(b.dueDate!));
    return items[0];
  }, [data, today, bySlug]);

  return (
    <section
      id="daily-review"
      className="rounded-xl border border-border bg-surface/60 p-5"
      aria-label="Daily review queue"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <ClockIcon className="text-accent" /> Daily Review
          </h2>
          <p className="mt-1 text-sm text-muted">
            {!hydrated
              ? "Loading your queue…"
              : queue.length > 0
                ? `${queue.length} problem${queue.length > 1 ? "s" : ""} due — recall them before you forget.`
                : "Nothing due. Rate a problem after solving it to schedule reviews."}
          </p>
        </div>
        {queue.length > 0 && (
          <Link
            href={`/problems/${queue[0].problem.slug}?review=1`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white shadow-lg shadow-accent/20 transition hover:brightness-110"
          >
            Start review <ArrowRightIcon width={14} height={14} />
          </Link>
        )}
      </div>

      {!hydrated && (
        <div className="space-y-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-9 animate-pulse rounded-lg bg-elevated" />
          ))}
        </div>
      )}

      {hydrated && queue.length > 0 && (
        <ul className="space-y-1.5">
          {queue.slice(0, PREVIEW).map(({ problem, progress }) => (
            <li key={problem.slug}>
              <Link
                href={`/problems/${problem.slug}?review=1`}
                className="flex items-center gap-3 rounded-lg border border-border bg-bg/50 px-3 py-2 text-sm transition hover:border-border-strong hover:bg-hover"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: CATEGORY_BY_ID[problem.category].accent }}
                />
                <span className="min-w-0 flex-1 truncate">{problem.title}</span>
                <span className="hidden text-xs text-subtle sm:inline">
                  {CATEGORY_BY_ID[problem.category].name}
                </span>
                <span className="text-xs text-[#c9c0ff]">
                  {formatDue(progress.dueDate!, today).replace("Due today", "Today")}
                </span>
                <DifficultyBadge difficulty={problem.difficulty} />
              </Link>
            </li>
          ))}
          {queue.length > PREVIEW && (
            <li className="px-1 pt-1 text-xs text-subtle">+ {queue.length - PREVIEW} more in the queue</li>
          )}
        </ul>
      )}

      {hydrated && queue.length === 0 && (
        <div className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
          <p className="text-fg">You&apos;re all caught up 🎉</p>
          {upcoming ? (
            <p className="mt-1 text-xs">
              Next review: <span className="text-fg">{bySlug.get(upcoming.slug)?.title}</span> ·{" "}
              {diffDays(today, upcoming.dueDate!) === 1 ? "tomorrow" : `in ${diffDays(today, upcoming.dueDate!)} days`}
            </p>
          ) : (
            <p className="mt-1 text-xs">
              Intervals: {Object.values(RATING_META).map((m) => `${m.label} ${m.days}d`).join(" · ")}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
