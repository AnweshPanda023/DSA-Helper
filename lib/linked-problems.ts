import type { ProblemMeta } from "@/data/types";
import type { ProblemMatch } from "@/types/dsa";

/**
 * Resolve the problems that belong to a data structure from the problem registry.
 * Pinned slugs come first (in the order given), then every problem whose category
 * is listed or whose title contains one of the keywords (registry order).
 */
export function matchProblems(match: ProblemMatch, problems: ProblemMeta[]): ProblemMeta[] {
  const bySlug = new Map(problems.map((p) => [p.slug, p]));
  const categories = new Set(match.categories ?? []);
  const keywords = (match.titleKeywords ?? []).map((k) => k.toLowerCase());

  const result: ProblemMeta[] = [];
  const seen = new Set<string>();
  const add = (p: ProblemMeta | undefined) => {
    if (p && !seen.has(p.slug)) {
      seen.add(p.slug);
      result.push(p);
    }
  };

  for (const slug of match.pinned ?? []) add(bySlug.get(slug));
  for (const p of problems) {
    if (categories.has(p.category) || keywords.some((k) => p.title.toLowerCase().includes(k))) add(p);
  }
  return result;
}
