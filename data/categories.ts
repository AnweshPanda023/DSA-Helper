import type { Category, CategoryId } from "../types/dsa";

/** Ordered like the NeetCode 150 roadmap. */
export const CATEGORIES: Category[] = [
  {
    id: "arrays-hashing",
    name: "Arrays & Hashing",
    trigger: "Need O(1) lookup, counting, grouping or de-duplication",
    description:
      "Trade memory for time. Whenever you catch yourself re-scanning the array to ask 'have I seen this?' or 'how many of these?', a hash map/set replaces the inner loop.",
    accent: "#60a5fa",
  },
  {
    id: "two-pointers",
    name: "Two Pointers",
    trigger: "Sorted input / palindrome + pair or triplet condition",
    description:
      "Two indices walk the data (usually from both ends) and each comparison lets you discard one side for good, turning O(n²) pair searches into O(n).",
    accent: "#38bdf8",
  },
  {
    id: "sliding-window",
    name: "Sliding Window",
    trigger: "Contiguous subarray/substring + optimal length/sum",
    description:
      "Maintain a window [left, right] and an invariant about its contents. Expand right to explore, shrink left to repair the invariant. Neither pointer moves backwards.",
    accent: "#2dd4bf",
  },
  {
    id: "stack",
    name: "Stack",
    trigger: "Nesting/matching, or 'next greater/smaller element'",
    description:
      "Last-in-first-out mirrors nested structure. A monotonic stack answers 'next greater/smaller' queries in one pass by discarding elements that can never be an answer.",
    accent: "#a78bfa",
  },
  {
    id: "binary-search",
    name: "Binary Search",
    trigger: "Sorted or monotonic condition + O(log n) requirement",
    description:
      "Anything with a clear 'false…false true…true' boundary can be binary searched — including the answer space itself (search on answer).",
    accent: "#f472b6",
  },
  {
    id: "linked-list",
    name: "Linked List",
    trigger: "Pointer rewiring, cycles, middle / k-th from end",
    description:
      "Use a dummy head to avoid edge cases, fast/slow pointers for cycles and midpoints, and be careful to save `next` before overwriting it.",
    accent: "#fb7185",
  },
  {
    id: "trees",
    name: "Trees",
    trigger: "Hierarchy → solve left, solve right, combine at the node",
    description:
      "Most tree problems are recursion with a tiny local step. Use DFS for depth/path questions and BFS (queue) for level-by-level questions.",
    accent: "#4ade80",
  },
  {
    id: "tries",
    name: "Tries",
    trigger: "Many lookups by prefix / autocomplete / dictionary search",
    description:
      "A tree where each edge is a character. Shared prefixes are stored once, making prefix queries O(length of word) regardless of dictionary size.",
    accent: "#a3e635",
  },
  {
    id: "heap",
    name: "Heap / Priority Queue",
    trigger: "Top-K, k-th largest, or repeatedly need current min/max",
    description:
      "When you need the best element *right now* while data keeps changing, a heap gives O(log n) push/pop. Keep a heap of size k for top-k problems.",
    accent: "#facc15",
  },
  {
    id: "backtracking",
    name: "Backtracking",
    trigger: "Generate all subsets / permutations / combinations",
    description:
      "Choose → explore → un-choose. Build a partial solution, recurse, then undo the choice. Prune early whenever a branch can't lead to a valid answer.",
    accent: "#fbbf24",
  },
  {
    id: "graphs",
    name: "Graphs",
    trigger: "Grid/connections/dependencies → BFS, DFS, Union-Find, Topo sort",
    description:
      "Model entities as nodes and relations as edges. Components → DFS/BFS/DSU, shortest unweighted path → BFS, ordering with dependencies → topological sort.",
    accent: "#fb923c",
  },
  {
    id: "advanced-graphs",
    name: "Advanced Graphs",
    trigger: "Weighted edges: shortest path or minimum spanning tree",
    description:
      "Dijkstra (non-negative weights), Bellman-Ford / BFS-by-stops (limited edges), Prim/Kruskal (MST), plus Eulerian paths and topological ordering of characters.",
    accent: "#f97316",
  },
  {
    id: "dp-1d",
    name: "1-D Dynamic Programming",
    trigger: "Best/number of ways where state is one index or amount",
    description:
      "Define dp[i] precisely, write the recurrence from earlier states, set base cases, then iterate (or memoise). Often only the last 1–2 values are needed.",
    accent: "#e879f9",
  },
  {
    id: "dp-2d",
    name: "2-D Dynamic Programming",
    trigger: "Two sequences or a grid → state is (i, j)",
    description:
      "When two strings/arrays interact or you walk a grid, the state needs two indices. Fill a table where each cell depends on its neighbours.",
    accent: "#c084fc",
  },
  {
    id: "greedy",
    name: "Greedy",
    trigger: "Local best choice provably gives the global best",
    description:
      "Sort or scan once, always take the locally optimal move. Always ask 'what's the exchange argument that proves this can't be beaten?'",
    accent: "#34d399",
  },
  {
    id: "intervals",
    name: "Intervals",
    trigger: "Overlapping ranges, meetings, merging or scheduling",
    description:
      "Sort by start (or end), then sweep while tracking the current block or the number of concurrent intervals (heap / two-pointer on starts and ends).",
    accent: "#22d3ee",
  },
  {
    id: "math-geometry",
    name: "Math & Geometry",
    trigger: "Matrix manipulation or number properties / invariants",
    description:
      "Look for in-place tricks (transpose + reverse), cycle detection on number sequences, fast exponentiation, and careful carry/overflow handling.",
    accent: "#94a3b8",
  },
  {
    id: "bit-manipulation",
    name: "Bit Manipulation",
    trigger: "XOR cancels pairs; bits as flags or binary arithmetic",
    description:
      "x ^ x = 0, x & (x-1) clears the lowest set bit, shifts multiply/divide by 2. Gives O(1) space solutions to counting problems.",
    accent: "#f43f5e",
  },
];

export const CATEGORY_BY_ID: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;
