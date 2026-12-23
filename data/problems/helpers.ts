import type { CategoryId, Difficulty, Problem, ProblemContent } from "../../types/dsa";

type D = "E" | "M" | "H";

const DIFF: Record<D, Difficulty> = { E: "Easy", M: "Medium", H: "Hard" };

/** "Pow(x, n)" -> "powx-n" (matches LeetCode's URL slugs). */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/**
 * Declare a problem that hasn't been fully authored yet.
 * It still appears on the dashboard and can be tracked (ratings, notes, SRS).
 *
 * To author it later, pass `content` (see `ProblemContent` in ../types).
 *
 * @example
 *   p(217, "Contains Duplicate", "E", "arrays-hashing")
 */
export function p(
  leetcodeId: number,
  title: string,
  difficulty: D,
  category: CategoryId,
  content?: ProblemContent,
  leetcodeSlug?: string,
): Problem {
  return {
    slug: slugify(title),
    leetcodeId,
    title,
    difficulty: DIFF[difficulty],
    category,
    ...(leetcodeSlug ? { leetcodeSlug } : {}),
    ...(content ? { content } : {}),
  };
}
