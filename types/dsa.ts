/**
 * Every content type in the app.
 *   - Problems & categories        -> data/problems/*.ts, data/categories.ts
 *   - Data structures              -> data/data-structures.ts
 *   - Patterns + templates         -> data/patterns.ts
 *   - Quiz questions               -> data/quizzes.ts
 */

/* ------------------------------------------------------------------ */
/*  Categories & problems                                              */
/* ------------------------------------------------------------------ */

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

/** Step 1 of the thinking flow: the naive approach, traced on a tiny input. */
export interface BruteForceWalkthrough {
  sampleInput: string;
  /** Plain-English steps of the naive approach. */
  steps: string[];
  /** Monospace picture of the repeated work. */
  visual: string;
  /** One line naming the waste, e.g. "Nested loop re-scans the same elements". */
  bottleneck: string;
  /** e.g. "O(n²)" */
  complexity: string;
}

export interface ProblemContent {
  /** Paraphrased problem statement (not copied verbatim from LeetCode). */
  statement: string;
  examples: { input: string; output: string; note?: string }[];
  /** Name of the underlying pattern, e.g. "Sliding Window (variable size)". */
  patternName: string;
  /** Card in the Patterns Hub that teaches this technique. */
  patternId: PatternId;
  /** One-line sticky memory hook. */
  mnemonic: string;

  walkthrough: BruteForceWalkthrough;

  /** Exactly three hints: Nudge -> Approach -> Edge Case. */
  hints: [Hint, Hint, Hint];

  intuition: {
    bruteForce: string;
    whyItFails: string;
    /** The one-sentence trick. */
    aha: string;
    mentalShift: string;
  };

  /** Numbered, syntax-free steps. Step n is referenced in the code as `# [n]`. */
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

  /** Tiny input the dry run is traced on. Attached from data/dry-runs.ts. */
  dryRunInput?: string;
  /** Watch the optimal algorithm run, one tap at a time. */
  dryRunSteps?: DryRunStep[];
}

export const TRACE_TONES = ["idle", "active", "visited", "window", "done", "bad", "muted"] as const;

export type TraceTone = (typeof TRACE_TONES)[number];

/** One cell of an array, grid, heap or DP table. */
export interface TraceCell {
  value: string;
  /** Index or coordinate printed above the cell. */
  label?: string;
  tone?: TraceTone;
  /** Pointers sitting on this cell, e.g. `["L", "R"]`. */
  pointers?: string[];
}

/** One picture of the algorithm's state. A step can show several panels. */
export type TracePanel =
  | { kind: "cells"; caption?: string; cells: TraceCell[] }
  | { kind: "bars"; caption?: string; bars: { value: number; label?: string; tone?: TraceTone; pointers?: string[] }[] }
  | { kind: "grid"; caption?: string; rows: TraceCell[][] }
  | { kind: "map"; caption?: string; entries: { key: string; value: string; tone?: TraceTone }[] }
  | { kind: "stack"; caption?: string; items: { value: string; tone?: TraceTone }[]; note?: string }
  | { kind: "queue"; caption?: string; items: { value: string; tone?: TraceTone }[]; note?: string }
  | {
      kind: "tree";
      caption?: string;
      nodes: { id: string; label: string; parent?: string; side?: "left" | "right"; tone?: TraceTone }[];
    }
  | { kind: "list"; caption?: string; items: { value: string; tone?: TraceTone }[]; note?: string }
  | { kind: "intervals"; caption?: string; items: { start: number; end: number; tone?: TraceTone; label?: string }[] };

export interface DryRunStep {
  /** 1–2 plain sentences: what changed and why. */
  plain: string;
  /** The 1–2 Python lines executing at this step. */
  python: string;
  panels: TracePanel[];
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
/*  Data structures                                                    */
/* ------------------------------------------------------------------ */

export const DATA_STRUCTURE_IDS = [
  "dynamic-array",
  "hash-map",
  "linked-list",
  "stack",
  "queue-deque",
  "heap",
  "binary-tree",
  "trie",
  "graph",
  "union-find",
] as const;

export type DataStructureId = (typeof DATA_STRUCTURE_IDS)[number];

export interface CodeSample {
  title: string;
  description?: string;
  code: string;
}

export type MemoryLayout = "contiguous" | "pointers" | "hybrid";

export interface ComplexityRow {
  operation: "Access" | "Search" | "Insert" | "Delete";
  /** Big-O strings such as "O(1)", "O(log n)", "O(n)". */
  average: string;
  worst: string;
  note?: string;
}

export interface Signal {
  /** The phrase you'd see in a problem statement. */
  keyword: string;
  /** Why it points at this structure. */
  why: string;
}

export interface Gotcha {
  title: string;
  detail: string;
}

/**
 * How to find matching problems in the problem registry automatically.
 * A problem matches if its category is listed OR its title contains a keyword.
 * `pinned` slugs always match and are shown first.
 */
export interface ProblemMatch {
  categories?: CategoryId[];
  titleKeywords?: string[];
  pinned?: string[];
}

/** One core operation, taught as numbered plain English plus matching Python. */
export interface OperationGuide {
  id: string;
  title: string;
  /** Step n is the same idea as the `# Step n:` comment in `code`. */
  steps: string[];
  code: string;
}

export const VISUAL_IDS = [
  "array-vs-list",
  "hash-map",
  "stack-lifo",
  "queue-fifo",
  "min-heap",
  "binary-tree",
  "trie",
  "graph-repr",
  "union-find",
  "frequency-map",
  "prefix-sum",
  "hash-set",
  "two-pointers",
  "fast-slow",
  "sliding-window",
  "matching-brackets",
  "monotonic-stack",
  "binary-search",
  "binary-search-answer",
  "grid-traversal",
  "topo-sort",
  "tree-dfs",
  "tree-bfs",
  "top-k",
  "two-heaps",
  "k-way-merge",
  "backtracking",
  "permutations",
  "dp-1d",
  "dp-grid",
  "dp-knapsack",
  "sort-by-start",
  "sort-by-end",
] as const;

export type VisualId = (typeof VISUAL_IDS)[number];

export interface DataStructure {
  id: DataStructureId;
  name: string;
  tagline: string;
  /** Diagram shown at the top of the card. */
  visualId: VisualId;
  /** Core operations, each with plain-English steps and matching Python. */
  operationSteps: OperationGuide[];
  mentalModel: {
    /** Vivid real-world analogy. */
    analogy: string;
    memoryLayout: MemoryLayout;
    /** How it actually sits in memory. */
    memoryExplanation: string;
    /** Optional ASCII diagram. */
    diagram?: string;
  };
  complexity: ComplexityRow[];
  complexityNote?: string;
  /** 3–4 interview signals that scream "use this structure". */
  signals: Signal[];
  /** Tab 1: from-scratch implementation(s). */
  implementation: CodeSample[];
  /** Tab 2: interview standard-library cheat sheet. */
  stdlib: {
    samples: CodeSample[];
    gotchas: Gotcha[];
  };
  problemMatch: ProblemMatch;
}

/* ------------------------------------------------------------------ */
/*  Patterns                                                           */
/* ------------------------------------------------------------------ */

export const PATTERN_GROUP_IDS = [
  "arrays-hashing",
  "two-pointers",
  "sliding-window",
  "stack",
  "binary-search",
  "graphs",
  "trees-tries",
  "heaps",
  "backtracking",
  "dp",
  "intervals-greedy",
] as const;

export type PatternGroupId = (typeof PATTERN_GROUP_IDS)[number];

export const PATTERN_IDS = [
  "frequency-map",
  "prefix-sum",
  "hash-set",
  "opposite-ends",
  "fast-slow",
  "fixed-window",
  "variable-window",
  "matching-brackets",
  "monotonic-stack",
  "binary-search-classic",
  "binary-search-answer",
  "grid-traversal",
  "graph-representation",
  "topological-sort",
  "union-find",
  "tree-dfs",
  "tree-bfs",
  "trie",
  "top-k",
  "two-heaps",
  "k-way-merge",
  "subsets",
  "permutations",
  "combination-sum",
  "dp-1d",
  "dp-grid",
  "dp-knapsack",
  "sort-by-start",
  "sort-by-end",
] as const;

export type PatternId = (typeof PATTERN_IDS)[number];

export interface PatternGroup {
  id: PatternGroupId;
  name: string;
  blurb: string;
}

/** One clickable "If you see X…" card. */
export interface Symptom {
  id: string;
  /** What the problem says. */
  clue: string;
  /** Extra search terms. */
  keywords: string[];
}

/**
 * A copy-pasteable skeleton. Lines ending in `# FILL THIS IN: …` change from
 * problem to problem; the UI highlights them.
 */
export interface TemplateVariant {
  id: string;
  title: string;
  description: string;
  skeleton: string;
  time: string;
  space: string;
}

export interface Pattern {
  id: PatternId;
  group: PatternGroupId;
  name: string;
  /** Diagram shown when the card is open. */
  visualId: VisualId;
  /** Plain-English description. */
  description: string;
  whenToUse: string[];
  /** Easy-to-remember one-liner. */
  tip: string;
  tricks: string[];
  watchOut: string;
  symptoms: Symptom[];
  templates: TemplateVariant[];
  /** Structures this pattern relies on (cross-links to the encyclopedia). */
  dataStructures: DataStructureId[];
  /** Practice problem slugs. */
  problems: string[];
}

/* ------------------------------------------------------------------ */
/*  Quiz                                                               */
/* ------------------------------------------------------------------ */

export const QUIZ_MODES = ["pattern", "structure", "optimize", "pitfall"] as const;

export type QuizMode = (typeof QUIZ_MODES)[number];

export interface QuizOption {
  text: string;
  /** Why this option is right, or why it fails. */
  why: string;
}

export interface QuizQuestion {
  id: string;
  mode: QuizMode;
  category: PatternGroupId;
  prompt: string;
  /** Optional Python snippet shown under the prompt. */
  code?: string;
  /** Four options. The first is the correct one; the UI shuffles them. */
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  /** One line to remember. */
  takeaway: string;
}
