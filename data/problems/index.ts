import { CATEGORIES } from "../categories";
import type { CategoryId, Problem, ProblemMeta } from "../../types/dsa";

import { arraysHashing } from "./arrays-hashing";
import { twoPointers } from "./two-pointers";
import { slidingWindow } from "./sliding-window";
import { stack } from "./stack";
import { binarySearch } from "./binary-search";
import { linkedList } from "./linked-list";
import { trees } from "./trees";
import { tries } from "./tries";
import { heap } from "./heap";
import { backtracking } from "./backtracking";
import { graphs } from "./graphs";
import { advancedGraphs } from "./advanced-graphs";
import { dp1d } from "./dp-1d";
import { dp2d } from "./dp-2d";
import { greedy } from "./greedy";
import { intervals } from "./intervals";
import { mathGeometry } from "./math-geometry";
import { bitManipulation } from "./bit-manipulation";
import { DRY_RUNS } from "../dry-runs";

/**
 * Register each category's problem list here. Adding a new batch of problems
 * only requires editing the matching `data/problems/<category>.ts` file.
 */
const PROBLEMS_BY_CATEGORY: Record<CategoryId, Problem[]> = {
  "arrays-hashing": arraysHashing,
  "two-pointers": twoPointers,
  "sliding-window": slidingWindow,
  stack,
  "binary-search": binarySearch,
  "linked-list": linkedList,
  trees,
  tries,
  heap,
  backtracking,
  graphs,
  "advanced-graphs": advancedGraphs,
  "dp-1d": dp1d,
  "dp-2d": dp2d,
  greedy,
  intervals,
  "math-geometry": mathGeometry,
  "bit-manipulation": bitManipulation,
};

/** All problems in roadmap order (category order, then in-category order). */
export const ALL_PROBLEMS: Problem[] = CATEGORIES.flatMap((c) => PROBLEMS_BY_CATEGORY[c.id]).map((pr) => {
  const run = DRY_RUNS[pr.slug];
  if (!pr.content || !run) return pr;
  return { ...pr, content: { ...pr.content, ...run } };
});

const BY_SLUG = new Map(ALL_PROBLEMS.map((pr) => [pr.slug, pr]));

export function getProblem(slug: string): Problem | undefined {
  return BY_SLUG.get(slug);
}

export function getProblemsByCategory(id: CategoryId): Problem[] {
  return PROBLEMS_BY_CATEGORY[id];
}

export function toMeta(pr: Problem): ProblemMeta {
  return {
    slug: pr.slug,
    leetcodeId: pr.leetcodeId,
    title: pr.title,
    difficulty: pr.difficulty,
    category: pr.category,
    hasContent: Boolean(pr.content),
  };
}

/** Light-weight list (no solution code) that is safe to pass to client components. */
export function getAllProblemMeta(): ProblemMeta[] {
  return ALL_PROBLEMS.map(toMeta);
}

/** Previous / next problem in roadmap order. */
export function getNeighbors(slug: string): { prev?: ProblemMeta; next?: ProblemMeta } {
  const i = ALL_PROBLEMS.findIndex((pr) => pr.slug === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? toMeta(ALL_PROBLEMS[i - 1]) : undefined,
    next: i < ALL_PROBLEMS.length - 1 ? toMeta(ALL_PROBLEMS[i + 1]) : undefined,
  };
}

export function leetcodeUrl(pr: Pick<Problem, "slug" | "leetcodeSlug">): string {
  return `https://leetcode.com/problems/${pr.leetcodeSlug ?? pr.slug}/`;
}
