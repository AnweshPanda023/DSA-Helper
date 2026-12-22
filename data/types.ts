/**
 * Core content schema.
 *
 * Everything in `data/` is plain, serialisable TypeScript so it can later be
 * generated in batches, moved into JSON, or loaded from a database/CMS.
 */

export type Difficulty = "Easy" | "Medium" | "Hard";

export const CATEGORY_IDS = [
  "arrays-hashing",
  "two-pointers",
  "sliding-window",
  "stack",
  "binary-search",
  "linked-list",
  "trees",
  "tries",
  "heap",
  "backtracking",
  "graphs",
  "advanced-graphs",
  "dp-1d",
  "dp-2d",
  "greedy",
  "intervals",
  "math-geometry",
  "bit-manipulation",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  name: string;
  /** Short one-liner shown as the "Pattern Trigger" badge. */
  trigger: string;
  /** Longer explanation of when to reach for this pattern. */
  description: string;
  /** Hex colour used for the category dot / accents. */
  accent: string;
}

/* ------------------------------------------------------------------ */
/*  Problems                                                           */
/* ------------------------------------------------------------------ */

export type HintLevel = "Nudge" | "Approach" | "Edge Case";

export interface Hint {
  level: HintLevel;
  text: string;
}

export interface Complexity {
  /** e.g. "O(n)" */
  value: string;
  /** Plain-English justification. */
  explanation: string;
}

export interface Pitfall {
  title: string;
  description: string;
  /** Optional snippet showing the bug. */
  buggy?: string;
  /** Optional snippet showing the fix. */
  fixed?: string;
}

export interface PatternConnection {
  /** Slug of a sibling problem (may be a not-yet-authored stub). */
  slug: string;
  /** What template/idea is shared with this problem. */
  sameTemplate: string;
  /** What is different compared to the current problem. */
  whatChanged: string;
}

export interface AlternativeSolution {
  title: string;
  code: string;
  note: string;
}

export interface ProblemContent {
  /** Paraphrased problem statement (not copied verbatim from LeetCode). */
  statement: string;
  examples: { input: string; output: string; note?: string }[];
  /** Name of the underlying pattern, e.g. "Sliding Window (variable size)". */
  patternName: string;

  /** Exactly three hints: Nudge -> Approach -> Edge Case. */
  hints: [Hint, Hint, Hint];

  intuition: {
    bruteForce: string;
    whyItFails: string;
    /** The one-sentence trick. Also used by Active Recall mode. */
    aha: string;
    mentalShift: string;
  };

  /** Language-agnostic steps. */
  pseudocode: string[];

  solution: {
    code: string;
    time: Complexity;
    space: Complexity;
    alternatives?: AlternativeSolution[];
  };

  /** 2–3 classic bugs for this specific problem. */
  pitfalls: Pitfall[];

  /** 2–3 siblings using the same template. */
  connections: PatternConnection[];

  /** Answers used by Active Recall mode. */
  recall: {
    patternName: string;
    timeComplexity: string;
    keyTrick: string;
  };
}

export interface Problem {
  slug: string;
  leetcodeId: number;
  title: string;
  difficulty: Difficulty;
  category: CategoryId;
  /** Override if the LeetCode URL slug differs from our slug. */
  leetcodeSlug?: string;
  /** Present once the problem has been fully authored. */
  content?: ProblemContent;
}

/** Light-weight version safe to ship to client bundles (no solution code). */
export interface ProblemMeta {
  slug: string;
  leetcodeId: number;
  title: string;
  difficulty: Difficulty;
  category: CategoryId;
  hasContent: boolean;
}

/* ------------------------------------------------------------------ */
/*  Data structures encyclopedia                                       */
/* ------------------------------------------------------------------ */

export interface CodeSample {
  title: string;
  description?: string;
  code: string;
}

export interface ComplexityRow {
  operation: "Access" | "Search" | "Insert" | "Delete" | (string & {});
  average: string;
  worst: string;
  note?: string;
}

export interface DataStructure {
  slug: string;
  name: string;
  tagline: string;
  mentalModel: {
    analogy: string;
    underTheHood: string;
    /** Optional ASCII diagram of the memory layout. */
    diagram?: string;
  };
  /** Clean from-scratch implementation(s). */
  implementation: CodeSample[];
  /** Standard-library equivalents. */
  stdlib: CodeSample[];
  complexity: ComplexityRow[];
  complexityNote?: string;
  /** Problem keywords that scream "use this". */
  reachFor: { keyword: string; why?: string }[];
  /** Related problem slugs. */
  relatedProblems: string[];
}

/* ------------------------------------------------------------------ */
/*  Pattern cheat sheet                                                */
/* ------------------------------------------------------------------ */

export interface LookupRow {
  id: string;
  /** "If the problem says …" */
  clue: string;
  /** "… try this" */
  technique: string;
  why: string;
  category: CategoryId;
  /** Slug of the matching template in `templates`. */
  templateId?: string;
  examples: string[];
}

export interface PatternTemplate {
  id: string;
  name: string;
  summary: string;
  whenToUse: string[];
  code: string;
  /** What you customise when adapting the template. */
  customize: string[];
  time: string;
  space: string;
}

export interface DecisionOption {
  label: string;
  /** Either another node id or a terminal result. */
  next: string | { result: DecisionResult };
}

export interface DecisionResult {
  technique: string;
  detail: string;
  templateId?: string;
  examples: string[];
}

export interface DecisionNode {
  id: string;
  question: string;
  hint?: string;
  options: DecisionOption[];
}
