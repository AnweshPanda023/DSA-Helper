import type { DecisionNode } from "../types";

export const DECISION_ROOT = "start";

/**
 * Interactive "What kind of problem is this?" tree.
 * Each option either points to another node by id or ends in a result.
 */
export const DECISION_TREE: DecisionNode[] = [
  {
    id: "start",
    question: "What is the input mostly made of?",
    options: [
      { label: "Array or string", next: "array-goal" },
      { label: "Linked list", next: "list-goal" },
      { label: "Tree (root / left / right)", next: "tree-goal" },
      { label: "Graph, grid, or dependencies", next: "graph-goal" },
      { label: "Numbers/bits with no obvious structure", next: "numbers-goal" },
    ],
  },

  /* ---------------------------- arrays / strings ---------------------------- */
  {
    id: "array-goal",
    question: "What are you asked to produce?",
    options: [
      { label: "All combinations / subsets / permutations", next: { result: { technique: "Backtracking", detail: "Enumerate with choose → explore → un-choose; prune impossible branches and skip duplicates after sorting.", templateId: "backtracking", examples: ["subsets", "permutations", "combination-sum"] } } },
      { label: "Min / max / count of ways, with choices at each step", next: "dp-check" },
      { label: "Something about a contiguous subarray / substring", next: "contiguous" },
      { label: "A pair / triplet or a lookup (seen? count?)", next: "pair-check" },
      { label: "Intervals / overlapping ranges", next: { result: { technique: "Sort by start, then sweep", detail: "Compare only with the last merged block; use a min-heap of end times when you need concurrency.", templateId: "intervals", examples: ["merge-intervals", "insert-interval", "meeting-rooms-ii"] } } },
      { label: "Top K / k-th / running median", next: { result: { technique: "Heap (size-k heap or two heaps)", detail: "Keep only the k best candidates. For a running median use a max-heap for the lower half and a min-heap for the upper half.", templateId: "heap-top-k", examples: ["kth-largest-element-in-a-stream", "find-median-from-data-stream"] } } },
      { label: "Matching / nesting / next greater element", next: { result: { technique: "Stack / monotonic stack", detail: "LIFO mirrors nesting; a monotonic stack resolves 'next greater/smaller' in a single pass.", templateId: "monotonic-stack", examples: ["valid-parentheses", "daily-temperatures"] } } },
    ],
  },
  {
    id: "dp-check",
    question: "Does a locally best choice always lead to the global optimum (provable)?",
    hint: "Try a small counter-example. If greedy breaks (coins [1,3,4]), you need DP.",
    options: [
      { label: "Yes — sort or scan once", next: { result: { technique: "Greedy", detail: "Take the locally optimal move and justify it with an exchange argument. Often sort first.", examples: ["jump-game", "gas-station", "maximum-subarray"] } } },
      { label: "No / not sure — state depends on earlier answers", next: "dp-dims" },
    ],
  },
  {
    id: "dp-dims",
    question: "How many things do you need to index to describe a subproblem?",
    options: [
      { label: "One (position, remaining amount, length)", next: { result: { technique: "1-D DP", detail: "dp[i] = best answer for the first i items / amount i. Write the recurrence from earlier states; often only the last 1–2 values are needed.", templateId: "dp", examples: ["climbing-stairs", "house-robber", "coin-change"] } } },
      { label: "Two (two strings, or a grid position)", next: { result: { technique: "2-D DP", detail: "dp[i][j] over a prefix of each string or a grid cell. Each cell derives from its left/up/diagonal neighbours.", templateId: "dp", examples: ["longest-common-subsequence", "edit-distance", "unique-paths"] } } },
    ],
  },
  {
    id: "contiguous",
    question: "What is the shape of the question?",
    options: [
      { label: "Longest / shortest window satisfying a condition (all positive / countable)", next: { result: { technique: "Sliding window", detail: "Expand right, shrink left to keep the invariant. Longest → update after shrinking; shortest → update while shrinking.", templateId: "sliding-window", examples: ["longest-substring-without-repeating-characters", "minimum-window-substring"] } } },
      { label: "Count subarrays with an exact sum (negatives allowed)", next: { result: { technique: "Prefix sums + hash map", detail: "prefix − k must have been seen earlier. Seed the map with {0: 1}.", templateId: "prefix-sum", examples: ["product-of-array-except-self"] } } },
      { label: "Best subarray sum / product", next: { result: { technique: "Kadane / 1-D DP", detail: "Carry the best subarray ending at i (and the min too, for products). Decide to extend or restart.", templateId: "dp", examples: ["maximum-subarray", "maximum-product-subarray"] } } },
    ],
  },
  {
    id: "pair-check",
    question: "Is the array sorted (or can you sort it without losing needed info)?",
    options: [
      { label: "Yes — sorted, pair/triplet/partition", next: { result: { technique: "Two pointers", detail: "Start at both ends; the comparison tells you which pointer to move. For triplets fix one element first.", templateId: "two-pointers", examples: ["two-sum-ii-input-array-is-sorted", "3sum", "container-with-most-water"] } } },
      { label: "Yes — and I need to find a value or boundary fast", next: { result: { technique: "Binary search", detail: "Define a monotonic predicate. Works on indices or on the answer space itself.", templateId: "binary-search", examples: ["binary-search", "koko-eating-bananas"] } } },
      { label: "No — I need to remember what I've seen", next: { result: { technique: "Hash map / set", detail: "Trade O(n) memory for O(1) lookups: seen sets, frequency counters, complements, canonical keys for grouping.", examples: ["two-sum", "contains-duplicate", "group-anagrams"] } } },
    ],
  },

  /* ---------------------------- linked list ---------------------------- */
  {
    id: "list-goal",
    question: "What do you need from the list?",
    options: [
      { label: "Detect a cycle, find the middle, k-th from the end", next: { result: { technique: "Fast & slow pointers", detail: "Different speeds meet inside a cycle; when fast hits the end, slow is at the middle.", templateId: "fast-slow", examples: ["linked-list-cycle", "remove-nth-node-from-end-of-list"] } } },
      { label: "Reverse / merge / reorder / delete nodes", next: { result: { technique: "Pointer rewiring with a dummy head", detail: "Save `next` before overwriting; use a dummy node to avoid head special cases; combine with fast/slow to find the midpoint.", examples: ["reverse-linked-list", "merge-two-sorted-lists", "reorder-list"] } } },
      { label: "Fast lookups by key plus ordering (cache)", next: { result: { technique: "Hash map + doubly linked list", detail: "Map gives O(1) node access; the list gives O(1) reordering. This is the LRU cache design.", examples: ["lru-cache"] } } },
    ],
  },

  /* ---------------------------- tree ---------------------------- */
  {
    id: "tree-goal",
    question: "How does the answer depend on the tree?",
    options: [
      { label: "Level by level (views, widths, min depth)", next: { result: { technique: "BFS with a queue", detail: "Snapshot `len(queue)` at the start of each level and process exactly that many nodes.", templateId: "bfs", examples: ["binary-tree-level-order-traversal", "binary-tree-right-side-view"] } } },
      { label: "Combine info from the left and right subtrees", next: { result: { technique: "Recursive DFS (post-order)", detail: "Base case on None, trust the recursion, combine children's results (optionally updating a global best).", templateId: "dfs", examples: ["invert-binary-tree", "diameter-of-binary-tree", "binary-tree-maximum-path-sum"] } } },
      { label: "It's a BST (ordered) — kth, validate, LCA", next: { result: { technique: "BST property: inorder / bounds / decision walk", detail: "Inorder gives sorted order; validate with (low, high) ranges; for LCA walk down comparing to both values.", examples: ["validate-binary-search-tree", "kth-smallest-element-in-a-bst", "lowest-common-ancestor-of-a-binary-search-tree"] } } },
    ],
  },

  /* ---------------------------- graph ---------------------------- */
  {
    id: "graph-goal",
    question: "What does the problem ask?",
    options: [
      { label: "Count / size of connected groups (islands, regions)", next: { result: { technique: "DFS/BFS flood fill (or Union-Find)", detail: "First unvisited node starts a component; consume it with DFS/BFS. Use Union-Find if edges arrive over time.", templateId: "dfs", examples: ["number-of-islands", "max-area-of-island"] } } },
      { label: "Fewest steps / shortest path", next: "shortest-kind" },
      { label: "Ordering with prerequisites / detect a cycle in a directed graph", next: { result: { technique: "Topological sort", detail: "Kahn's algorithm: process zero in-degree nodes; if fewer than n are processed there is a cycle.", templateId: "topological-sort", examples: ["course-schedule", "course-schedule-ii", "alien-dictionary"] } } },
      { label: "Is it a tree / redundant edge / merge groups", next: { result: { technique: "Union-Find", detail: "union() returning False means the edge closes a cycle.", templateId: "union-find", examples: ["redundant-connection", "graph-valid-tree"] } } },
      { label: "Connect everything at minimum total cost", next: { result: { technique: "Minimum spanning tree (Kruskal/Prim)", detail: "Sort edges by weight and union components (Kruskal) or grow from a start node with a heap (Prim).", templateId: "union-find", examples: ["min-cost-to-connect-all-points"] } } },
    ],
  },
  {
    id: "shortest-kind",
    question: "Do edges have different weights?",
    options: [
      { label: "No — every move costs 1", next: { result: { technique: "BFS", detail: "First arrival at a node is the shortest. Use multi-source BFS when there are many starting points.", templateId: "bfs", examples: ["rotting-oranges", "word-ladder"] } } },
      { label: "Yes — non-negative weights", next: { result: { technique: "Dijkstra", detail: "Min-heap of (distance, node); skip stale heap entries. Add extra state (e.g., stops used) when the problem limits it.", templateId: "dijkstra", examples: ["network-delay-time", "cheapest-flights-within-k-stops"] } } },
    ],
  },

  /* ---------------------------- numbers ---------------------------- */
  {
    id: "numbers-goal",
    question: "What does the problem hint at?",
    options: [
      { label: "'Appears twice except one', O(1) space, binary representation", next: { result: { technique: "Bit manipulation (XOR, n & (n−1))", detail: "XOR cancels pairs; n & (n−1) clears the lowest set bit; shifts multiply/divide by 2.", examples: ["single-number", "number-of-1-bits", "counting-bits"] } } },
      { label: "Search a value/threshold in a monotonic range", next: { result: { technique: "Binary search on the answer", detail: "Binary search the numeric answer with a feasibility check.", templateId: "binary-search", examples: ["koko-eating-bananas"] } } },
      { label: "Matrix rotation, spirals, powers, digit arithmetic", next: { result: { technique: "Math / geometry tricks", detail: "Transpose + reverse for rotation, boundary pointers for spiral, fast exponentiation for pow, carry handling for digit arithmetic.", examples: ["rotate-image", "spiral-matrix", "powx-n"] } } },
    ],
  },
];

export const DECISION_BY_ID = new Map(DECISION_TREE.map((n) => [n.id, n]));
