/**
 * Types for the two reference modules:
 *   - Data Structures Encyclopedia  (data/data-structures.ts)
 *   - Pattern Decision Tree + Templates (data/patterns.ts)
 *
 * Problem/category types live in data/types.ts.
 */
import type { CategoryId } from "@/data/types";

/* ------------------------------------------------------------------ */
/*  Shared                                                             */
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

export const PATTERN_IDS = [
  "binary-search",
  "sliding-window",
  "two-pointers",
  "stack",
  "heap",
  "backtracking",
  "bfs",
  "graph-connectivity",
  "dp",
  "intervals",
] as const;

export type PatternId = (typeof PATTERN_IDS)[number];

export interface CodeSample {
  title: string;
  description?: string;
  code: string;
}

/* ------------------------------------------------------------------ */
/*  Data structures                                                    */
/* ------------------------------------------------------------------ */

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

export interface DataStructure {
  id: DataStructureId;
  name: string;
  tagline: string;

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

/** One clickable "If you see X…" card. */
export interface Symptom {
  id: string;
  /** What the problem says. */
  clue: string;
  /** Extra search terms. */
  keywords: string[];
}

/**
 * A copy-pasteable skeleton. Lines ending in `# FILL THIS IN: …` are the 2–4
 * lines that change from problem to problem; the UI highlights them.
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
  name: string;
  /** The "Try Y" one-liner. */
  tagline: string;
  why: string;
  watchOut: string;
  symptoms: Symptom[];
  templates: TemplateVariant[];
  /** Structures this pattern relies on (cross-links to the encyclopedia). */
  dataStructures: DataStructureId[];
  /** Practice problem slugs. */
  problems: string[];
}
