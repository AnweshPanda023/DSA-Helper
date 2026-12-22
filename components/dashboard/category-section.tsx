import type { Category } from "@/data/types";
import type { CategoryStats } from "@/lib/progress/selectors";
import { cn } from "@/lib/utils";
import { TriggerBadge } from "../ui/badges";
import { ChevronIcon } from "../ui/icons";
import { ProgressBar } from "../ui/progress-bar";

interface Props {
  category: Category;
  stats: CategoryStats;
  /** Number of problems visible after filtering. */
  visibleCount: number;
  open: boolean;
  onToggle: () => void;
  lessons: number;
  children: React.ReactNode;
}

export function CategorySection({ category, stats, visibleCount, open, onToggle, lessons, children }: Props) {
  const pct = stats.total === 0 ? 0 : Math.round((stats.mastered / stats.total) * 100);
  return (
    <section
      id={`cat-${category.id}`}
      className="overflow-hidden rounded-xl border border-border bg-surface/60"
      aria-label={category.name}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full flex-col gap-3 p-4 text-left transition-colors hover:bg-hover/50 sm:flex-row sm:items-center sm:gap-6"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: category.accent }} />
            <h2 className="truncate text-[15px] font-semibold tracking-tight">{category.name}</h2>
            <span className="text-xs text-subtle">
              {visibleCount !== stats.total ? `${visibleCount} of ${stats.total}` : stats.total} problems
            </span>
            {lessons > 0 && (
              <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-[#c9c0ff]">
                {lessons} lesson{lessons > 1 ? "s" : ""}
              </span>
            )}
            {stats.due > 0 && (
              <span className="rounded-md border border-accent/30 px-1.5 py-0.5 text-[11px] font-medium text-[#c9c0ff]">
                {stats.due} due
              </span>
            )}
          </div>
          <TriggerBadge text={category.trigger} className="self-start" />
        </div>

        <div className="flex items-center gap-4 sm:w-64">
          <div className="flex-1">
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-muted">
                {stats.mastered}/{stats.total} mastered
              </span>
              <span className="font-medium tabular-nums text-fg">{pct}%</span>
            </div>
            <ProgressBar total={stats.total} mastered={stats.mastered} struggled={stats.struggled} label={`${category.name} mastery`} />
          </div>
          <ChevronIcon className={cn("shrink-0 text-subtle transition-transform", open && "rotate-90")} />
        </div>
      </button>

      {open && (
        <div className="animate-fade-in border-t border-border">
          <p className="border-b border-border/60 px-4 py-2.5 text-xs leading-5 text-muted">{category.description}</p>
          <div className="divide-y divide-border/60">{children}</div>
        </div>
      )}
    </section>
  );
}
