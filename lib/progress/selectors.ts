import { isDue, statusFromRating, type Status } from "../srs";
import { diffDays, type DateKey } from "../date";
import type { ProblemProgress, ProgressState } from "../storage/types";
import type { ProblemMeta } from "@/data/types";

export function getStatus(progress: ProblemProgress | undefined): Status {
  return statusFromRating(progress?.lastRating ?? null);
}

export function isProblemDue(progress: ProblemProgress | undefined, today: DateKey): boolean {
  return isDue(progress?.dueDate ?? null, today);
}

export interface DueItem {
  problem: ProblemMeta;
  progress: ProblemProgress;
  /** Days overdue (0 = due today). */
  overdueBy: number;
}

/** Due problems, most overdue first. */
export function getDueQueue(
  state: ProgressState,
  problems: ProblemMeta[],
  today: DateKey,
): DueItem[] {
  const items: DueItem[] = [];
  for (const problem of problems) {
    const progress = state.problems[problem.slug];
    if (progress && isProblemDue(progress, today)) {
      items.push({ problem, progress, overdueBy: diffDays(progress.dueDate!, today) });
    }
  }
  return items.sort((a, b) => b.overdueBy - a.overdueBy);
}

export interface CategoryStats {
  total: number;
  mastered: number;
  struggled: number;
  unseen: number;
  due: number;
}

export function computeStats(
  problems: ProblemMeta[],
  state: ProgressState,
  today: DateKey,
): CategoryStats {
  const stats: CategoryStats = { total: problems.length, mastered: 0, struggled: 0, unseen: 0, due: 0 };
  for (const pr of problems) {
    const progress = state.problems[pr.slug];
    const status = getStatus(progress);
    stats[status] += 1;
    if (isProblemDue(progress, today)) stats.due += 1;
  }
  return stats;
}
