import type { Pattern, PatternId } from "@/types/dsa";

/**
 * Convention for template skeletons:
 *   - A line ending in `# FILL THIS IN: ...` is one of the 2-3 lines that change
 *     from problem to problem. The UI highlights these lines.
 *   - Every other comment explains why the unchanging scaffolding exists.
 *     "Hide Comments (Self-Test)" strips those, but keeps the FILL THIS IN lines.
 */

/* ====================================================================== */
/*  1. Binary Search                                                       */
/* ====================================================================== */
const binarySearch: Pattern = {
  id: "binary-search",
  name: "Binary Search",
  tagline: "Halve the search space each step by asking a yes/no question that flips exactly once.",
  why: "If you can phrase the problem as 'is X good enough?' and the answer is False for small X and True for large X (or the reverse), then there is one boundary and you can find it in O(log n). It works on sorted arrays, but also on any monotonic ANSWER range such as speeds, capacities or days.",
  watchOut:
    "Off-by-one on the boundaries. Pick one invariant (here: the answer is always inside [lo, hi]) and never mix `<` with `<=` styles. Use `mid = lo + (hi - lo) // 2` in other languages to avoid overflow.",
  symptoms: [
    {
      id: "bs-sorted",
      clue: "Sorted array or monotonic search space",
      keywords: ["sorted", "ascending", "monotonic", "rotated", "find target", "O(log n)", "binary search"],
    },
    {
      id: "bs-min-feasible",
      clue: "“Smallest capacity / speed / days such that it still works” (binary search on the answer)",
      keywords: ["minimum", "maximum", "smallest", "largest", "capacity", "speed", "feasible", "can ship", "eating"],
    },
    {
      id: "bs-rotated",
      clue: "Sorted array that has been rotated, or you must beat O(n)",
      keywords: ["rotated", "pivot", "minimum in rotated", "O(log n)", "log"],
    },
    {
      id: "bs-matrix",
      clue: "Sorted matrix, or two sorted arrays and you need the median or kth element",
      keywords: ["matrix", "2d", "median", "two sorted arrays", "kth"],
    },
  ],
  templates: [
    {
      id: "bs-boundary",
      title: "Find the first True (works for arrays AND answer ranges)",
      description:
        "Search for the leftmost value where `feasible` becomes True. Plain 'find target' is the special case `feasible(mid) = nums[mid] >= target`.",
      skeleton: `def binary_search(lo: int, hi: int) -> int:
    # Invariant: the answer lies in [lo, hi]. feasible() is False...False True...True.
    def feasible(mid: int) -> bool:
        return ...                      # FILL THIS IN: the yes/no question at mid

    while lo < hi:                      # stop when the range is a single candidate
        mid = (lo + hi) // 2            # lower middle, so lo < hi guarantees progress
        if feasible(mid):
            hi = mid                    # mid might be the answer: keep it
        else:
            lo = mid + 1                # mid is too small: discard it
    return lo                           # FILL THIS IN: map lo back to the answer (or verify it)`,
      time: "O(log(hi - lo) · cost of feasible)",
      space: "O(1)",
    },
    {
      id: "bs-classic",
      title: "Classic: find an exact target in a sorted array",
      description: "Closed interval [lo, hi] with early exit when the target is found.",
      skeleton: `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1           # closed interval: both ends are still candidates
    while lo <= hi:                     # <= because a single element is still a candidate
        mid = (lo + hi) // 2
        if nums[mid] == target:         # FILL THIS IN: the "found it" condition
            return mid
        if nums[mid] < target:          # FILL THIS IN: which half can be discarded
            lo = mid + 1                # target must be to the right of mid
        else:
            hi = mid - 1                # target must be to the left of mid
    return -1                           # range is empty: not present`,
      time: "O(log n)",
      space: "O(1)",
    },
  ],
  dataStructures: ["dynamic-array"],
  problems: [
    "binary-search",
    "search-a-2d-matrix",
    "koko-eating-bananas",
    "find-minimum-in-rotated-sorted-array",
    "search-in-rotated-sorted-array",
    "median-of-two-sorted-arrays",
  ],
};

/* ====================================================================== */
/*  2. Sliding Window                                                      */
/* ====================================================================== */
const slidingWindow: Pattern = {
  id: "sliding-window",
  name: "Sliding Window",
  tagline: "Keep a window [left, right] over a contiguous range, expanding right and shrinking left.",
  why: "Brute force re-examines overlapping subarrays. A window reuses the work: add the new right element, remove the old left one, and maintain a running summary (sum, counts, set). Every index enters and leaves the window at most once, so the whole pass is O(n).",
  watchOut:
    "The shrink condition must be a `while`, not an `if`, because one new element can force several removals. Update the answer at the right moment: after the window is valid for 'longest', and inside the shrink loop for 'shortest'.",
  symptoms: [
    {
      id: "sw-contiguous",
      clue: "Contiguous subarray / substring + longest, shortest, or sum",
      keywords: ["subarray", "substring", "contiguous", "longest", "shortest", "sum", "window", "at most k", "k distinct"],
    },
    {
      id: "sw-no-repeat",
      clue: "“Longest substring with no repeats / at most K distinct / after K replacements”",
      keywords: ["no repeating", "distinct", "replacement", "at most", "unique characters"],
    },
    {
      id: "sw-min-cover",
      clue: "“Smallest window that contains all of …”",
      keywords: ["minimum window", "contains all", "cover", "permutation in string", "anagram in string"],
    },
    {
      id: "sw-fixed",
      clue: "Fixed-size window of K elements (max average, max in each window)",
      keywords: ["size k", "every k", "fixed", "average of k", "window maximum"],
    },
  ],
  templates: [
    {
      id: "sw-variable",
      title: "Variable window: longest valid",
      description: "Expand right every step; shrink left while the window is invalid; record the best valid length.",
      skeleton: `def longest_valid_window(s: list) -> int:
    left = 0
    best = 0
    state = {}                              # FILL THIS IN: what the window tracks (counts, set, sum)

    for right, x in enumerate(s):
        state[x] = state.get(x, 0) + 1      # FILL THIS IN: add s[right] to the state

        while not is_valid(state):          # FILL THIS IN: the validity rule (e.g. max count <= limit)
            state[s[left]] -= 1             # remove the leftmost element from the state
            left += 1                       # ...and shrink the window

        best = max(best, right - left + 1)  # window [left, right] is valid here
    return best`,
      time: "O(n)",
      space: "O(window state)",
    },
    {
      id: "sw-shortest",
      title: "Variable window: shortest that satisfies a condition",
      description: "Expand until the condition holds, then shrink as far as possible while it still holds, recording each time.",
      skeleton: `def shortest_valid_window(s: list, target) -> int:
    left = 0
    best = float("inf")
    state = {}                              # FILL THIS IN: running sum / need-counts

    for right, x in enumerate(s):
        state[x] = state.get(x, 0) + 1      # FILL THIS IN: add s[right]

        while satisfies(state, target):     # FILL THIS IN: the window is "good enough"
            best = min(best, right - left + 1)   # record BEFORE shrinking
            state[s[left]] -= 1             # remove s[left] from the state
            left += 1
    return 0 if best == float("inf") else best`,
      time: "O(n)",
      space: "O(window state)",
    },
  ],
  dataStructures: ["dynamic-array", "hash-map", "queue-deque"],
  problems: [
    "best-time-to-buy-and-sell-stock",
    "longest-substring-without-repeating-characters",
    "longest-repeating-character-replacement",
    "permutation-in-string",
    "minimum-window-substring",
    "sliding-window-maximum",
  ],
};

/* ====================================================================== */
/*  3. Two Pointers                                                        */
/* ====================================================================== */
const twoPointers: Pattern = {
  id: "two-pointers",
  name: "Two Pointers",
  tagline: "Two indexes walk the array; each comparison lets you safely discard one candidate.",
  why: "In a sorted array, comparing the two ends tells you which pointer to move: too small means move the left (larger) side, too big means move the right. Each step eliminates a whole row of impossible pairs, turning O(n²) into O(n). For palindromes the pointers mirror each other from the outside in.",
  watchOut:
    "Sort first if the problem allows it (but remember sorting costs O(n log n) and loses original indices). For 3Sum-style problems, skip duplicates for BOTH the anchor and the pointers or you'll return repeated triplets.",
  symptoms: [
    {
      id: "tp-pairs",
      clue: "Pairs / triplets in a sorted array, or a palindrome",
      keywords: ["pair", "triplet", "two sum", "3sum", "sorted", "target sum", "closest sum"],
    },
    {
      id: "tp-palindrome",
      clue: "Palindrome check, or compare / mirror both ends",
      keywords: ["palindrome", "reverse", "both ends", "symmetric", "valid palindrome"],
    },
    {
      id: "tp-inplace",
      clue: "In-place rewrite with O(1) space: remove duplicates, move zeros, partition",
      keywords: ["in place", "remove duplicates", "move zeroes", "partition", "O(1) space", "dutch flag"],
    },
    {
      id: "tp-area",
      clue: "Maximise area or water between two bars, moving the limiting side",
      keywords: ["container", "water", "area", "trap", "height", "two bars"],
    },
  ],
  templates: [
    {
      id: "tp-opposite",
      title: "Opposite ends (sorted array, pair search)",
      description: "Start at both ends and move inward based on how the current pair compares to the goal.",
      skeleton: `def two_pointer_pairs(nums: list[int], target: int) -> list[int]:
    nums.sort()                             # only needed if the input is not already sorted
    l, r = 0, len(nums) - 1

    while l < r:
        current = nums[l] + nums[r]         # FILL THIS IN: the value of the current pair
        if current == target:               # FILL THIS IN: the goal condition
            return [l, r]
        if current < target:                # FILL THIS IN: which side must move to improve
            l += 1                          # sum too small -> only a bigger left value can help
        else:
            r -= 1                          # sum too big -> only a smaller right value can help
    return []`,
      time: "O(n) after sorting",
      space: "O(1)",
    },
    {
      id: "tp-same-direction",
      title: "Same direction: read / write pointers (in-place filter)",
      description: "`read` scans every element; `write` marks where the next kept element goes.",
      skeleton: `def filter_in_place(nums: list[int]) -> int:
    write = 0                               # next slot to receive a kept element
    for read in range(len(nums)):
        if keep(nums[read]):                # FILL THIS IN: condition for keeping nums[read]
            nums[write] = nums[read]        # FILL THIS IN: what gets written (or swapped)
            write += 1
    return write                            # new logical length: nums[:write] is the result`,
      time: "O(n)",
      space: "O(1)",
    },
  ],
  dataStructures: ["dynamic-array"],
  problems: [
    "valid-palindrome",
    "two-sum-ii-input-array-is-sorted",
    "3sum",
    "container-with-most-water",
    "trapping-rain-water",
  ],
};

/* ====================================================================== */
/*  4. Stack / Monotonic Stack                                             */
/* ====================================================================== */
const stackPattern: Pattern = {
  id: "stack",
  name: "Stack / Monotonic Stack",
  tagline: "Remember unresolved items; the next arrival resolves the most recent ones first.",
  why: "Nested structures (brackets, expressions, recursion) resolve in last-in-first-out order, which is exactly what a stack does. A monotonic stack keeps unresolved indices sorted by value; a new element that breaks the order is the answer ('next greater', 'next smaller') for every element it pops. Each index is pushed once and popped once: O(n).",
  watchOut:
    "Decide first what the stack stores (indices vs values) and which direction it is monotonic. Choose `<` or `<=` deliberately when duplicates exist, and remember to flush leftovers at the end (often with a sentinel).",
  symptoms: [
    {
      id: "st-next",
      clue: "Next greater / smaller element, or nested brackets",
      keywords: ["next greater", "next smaller", "warmer", "daily temperatures", "stock span", "previous smaller"],
    },
    {
      id: "st-brackets",
      clue: "Nested brackets, matching pairs, or evaluating an expression",
      keywords: ["parentheses", "brackets", "balanced", "valid", "nested", "reverse polish", "expression"],
    },
    {
      id: "st-histogram",
      clue: "Largest rectangle / area bounded by nearest smaller bars",
      keywords: ["histogram", "rectangle", "nearest smaller", "bar", "area"],
    },
    {
      id: "st-undo",
      clue: "Undo / backspace / simulate recursion without recursion",
      keywords: ["undo", "backspace", "simulate", "iterative dfs", "min stack", "decode string"],
    },
  ],
  templates: [
    {
      id: "st-monotonic",
      title: "Monotonic stack: next greater element",
      description: "Stack of indices still waiting for an answer. When a new value beats the top, the top is resolved.",
      skeleton: `def next_greater(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)               # FILL THIS IN: default answer for unresolved items
    stack: list[int] = []                   # indices waiting for their answer, values decreasing

    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:  # FILL THIS IN: the "x resolves the top" rule (< vs >, <= vs <)
            j = stack.pop()
            result[j] = x                   # FILL THIS IN: record the answer for j (value or i - j)
        stack.append(i)                     # i must wait for its own answer
    return result`,
      time: "O(n)",
      space: "O(n)",
    },
    {
      id: "st-brackets",
      title: "Matching pairs with a stack",
      description: "Push openers; each closer must match the most recent opener.",
      skeleton: `def is_balanced(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}  # FILL THIS IN: closer -> opener map
    stack: list[str] = []

    for ch in s:
        if ch in pairs:                     # a closer must match the latest opener
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)                # FILL THIS IN: what to push for non-closers
    return not stack                        # leftover openers mean unbalanced`,
      time: "O(n)",
      space: "O(n)",
    },
  ],
  dataStructures: ["stack", "dynamic-array"],
  problems: [
    "valid-parentheses",
    "min-stack",
    "evaluate-reverse-polish-notation",
    "daily-temperatures",
    "car-fleet",
    "largest-rectangle-in-histogram",
  ],
};

/* ====================================================================== */
/*  5. Heap / Priority Queue                                               */
/* ====================================================================== */
const heapPattern: Pattern = {
  id: "heap",
  name: "Heap / Priority Queue",
  tagline: "Repeatedly grab the best item, or keep only the best K, without sorting everything.",
  why: "Sorting costs O(n log n) and gives you more than you need. A heap of size K gives the top K in O(n log K), and handles streams where data keeps arriving. Merging K sorted sources works because only the K current heads can be the next smallest.",
  watchOut:
    "`heapq` is a min-heap, so negate values for a max-heap. For top K LARGEST, use a MIN-heap of size K (the root is the weakest of the strong). Tie-breaking with non-comparable payloads needs an index in the tuple.",
  symptoms: [
    {
      id: "hp-topk",
      clue: "Top K / Kth largest / merge K sorted",
      keywords: ["top k", "k most frequent", "k closest", "k largest", "k smallest", "frequent"],
    },
    {
      id: "hp-kth",
      clue: "Kth largest / smallest element (static or streaming)",
      keywords: ["kth largest", "kth smallest", "stream", "running", "nth"],
    },
    {
      id: "hp-merge",
      clue: "Merge K sorted lists / arrays",
      keywords: ["merge k", "k sorted", "sorted lists", "smallest range"],
    },
    {
      id: "hp-schedule",
      clue: "Always process the most urgent / cheapest / largest next (scheduling, simulations, median of stream)",
      keywords: ["schedule", "cooldown", "median", "two heaps", "priority", "greedy", "stones", "dijkstra"],
    },
  ],
  templates: [
    {
      id: "hp-topk",
      title: "Top K with a bounded heap",
      description: "Keep a min-heap of size K. Whatever survives is the K best, and heap[0] is the Kth best.",
      skeleton: `import heapq

def top_k(items: list, k: int) -> list:
    heap: list = []                         # min-heap holding the best k seen so far

    for item in items:
        heapq.heappush(heap, score(item))   # FILL THIS IN: push (score, item); negate score for "smallest"
        if len(heap) > k:
            heapq.heappop(heap)             # evict the WORST of the best -> size stays k
    return heap                             # FILL THIS IN: unpack (score, item) pairs or return heap[0]`,
      time: "O(n log k)",
      space: "O(k)",
    },
    {
      id: "hp-merge",
      title: "Merge K sorted sequences / Dijkstra-style frontier",
      description: "The heap always contains the current head of each source; popping gives the next global item.",
      skeleton: `import heapq

def merge_k(sources: list[list[int]]) -> list[int]:
    heap = []
    for i, src in enumerate(sources):
        if src:
            heapq.heappush(heap, (src[0], i, 0))   # FILL THIS IN: (priority, source id, position)

    out: list[int] = []
    while heap:
        value, i, j = heapq.heappop(heap)          # globally smallest remaining
        out.append(value)
        if j + 1 < len(sources[i]):                # FILL THIS IN: the next item from the same source
            heapq.heappush(heap, (sources[i][j + 1], i, j + 1))
    return out`,
      time: "O(N log K)",
      space: "O(K)",
    },
  ],
  dataStructures: ["heap", "hash-map"],
  problems: [
    "kth-largest-element-in-a-stream",
    "last-stone-weight",
    "k-closest-points-to-origin",
    "kth-largest-element-in-an-array",
    "task-scheduler",
    "find-median-from-data-stream",
  ],
};

/* ====================================================================== */
/*  6. Backtracking                                                        */
/* ====================================================================== */
const backtracking: Pattern = {
  id: "backtracking",
  name: "Backtracking",
  tagline: "Build a solution one choice at a time; undo the choice and try the next.",
  why: "When you must list ALL combinations, permutations or subsets, you are walking a decision tree: at each level you choose one option, recurse, then un-choose. Constraints let you prune whole branches early, so you only visit valid partial solutions.",
  watchOut:
    "Append a COPY of the path (`path[:]`) when saving a result, and always undo the choice (`path.pop()`) after recursing. For combinations, pass a `start` index to avoid re-using earlier items and producing duplicate orderings. Sort first and skip equal neighbours to avoid duplicate results.",
  symptoms: [
    {
      id: "bt-all",
      clue: "All combinations, permutations, or subsets",
      keywords: ["all possible", "combinations", "permutations", "subsets", "power set", "generate", "enumerate", "list all"],
    },
    {
      id: "bt-constraints",
      clue: "Place things under constraints (N-Queens, Sudoku, word search on a grid)",
      keywords: ["n-queens", "sudoku", "word search", "place", "valid board", "grid path"],
    },
    {
      id: "bt-partition",
      clue: "Split / partition a string or array into valid pieces",
      keywords: ["partition", "palindrome partitioning", "split", "restore ip", "letter combinations"],
    },
    {
      id: "bt-target",
      clue: "Pick items that add up to a target (with or without reuse)",
      keywords: ["combination sum", "target", "add up", "reuse", "unlimited"],
    },
  ],
  templates: [
    {
      id: "bt-combinations",
      title: "Combinations / subsets (choose from a start index)",
      description: "Each call decides which element to add next; `start` prevents re-ordering duplicates.",
      skeleton: `def backtrack_combinations(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []

    def dfs(start: int) -> None:
        if is_solution(path):               # FILL THIS IN: when is path a complete answer?
            result.append(path[:])          # save a COPY, since path keeps mutating
            # (return here if answers cannot be extended further)

        for i in range(start, len(nums)):
            if not is_allowed(i, path):     # FILL THIS IN: prune (duplicates, over target, ...)
                continue
            path.append(nums[i])            # choose
            dfs(i + 1)                      # FILL THIS IN: i + 1 = no reuse, i = reuse allowed
            path.pop()                      # un-choose (backtrack)

    dfs(0)
    return result`,
      time: "O(2^n · n) for subsets",
      space: "O(n) recursion",
    },
    {
      id: "bt-permutations",
      title: "Permutations (use a visited array)",
      description: "At every position try every unused element.",
      skeleton: `def backtrack_permutations(nums: list[int]) -> list[list[int]]:
    result: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(nums)

    def dfs() -> None:
        if len(path) == len(nums):          # FILL THIS IN: completion rule
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i] or is_duplicate_branch(i):   # FILL THIS IN: extra pruning (e.g. skip equal neighbours after sorting)
                continue                    # already placed in this permutation
            used[i] = True                  # choose
            path.append(nums[i])
            dfs()
            path.pop()                      # un-choose
            used[i] = False

    dfs()
    return result`,
      time: "O(n! · n)",
      space: "O(n)",
    },
  ],
  dataStructures: ["dynamic-array", "hash-map"],
  problems: [
    "subsets",
    "combination-sum",
    "permutations",
    "subsets-ii",
    "word-search",
    "palindrome-partitioning",
    "n-queens",
  ],
};

/* ====================================================================== */
/*  7. BFS                                                                 */
/* ====================================================================== */
const bfs: Pattern = {
  id: "bfs",
  name: "BFS (Breadth-First Search)",
  tagline: "Explore layer by layer; the first time you reach a node is the shortest way there.",
  why: "BFS visits nodes in order of distance from the start. In an unweighted graph or grid, the first arrival at the target is automatically the shortest path, and level-by-level processing gives you level-order traversals and 'minutes until everything rots' simulations.",
  watchOut:
    "Mark nodes visited when you ENQUEUE them, not when you dequeue them, or the same cell gets queued many times. Use `deque.popleft()` (O(1)), never `list.pop(0)`. For several starting points (rotting oranges), push all of them in before the loop starts.",
  symptoms: [
    {
      id: "bfs-shortest",
      clue: "Shortest path in an unweighted grid / graph",
      keywords: ["shortest path", "minimum steps", "fewest moves", "unweighted", "maze", "word ladder", "shortest"],
    },
    {
      id: "bfs-level",
      clue: "Level-order traversal or “per depth” answers in a tree",
      keywords: ["level order", "by level", "right side view", "zigzag", "depth", "layer"],
    },
    {
      id: "bfs-multi",
      clue: "Spreads from several sources at once (rot, fire, distance to nearest gate)",
      keywords: ["multi-source", "rotting", "spreads", "nearest", "walls and gates", "minutes", "simultaneously"],
    },
    {
      id: "bfs-transform",
      clue: "Minimum transformations between states (word ladder, lock combinations)",
      keywords: ["transform", "word ladder", "lock", "state", "minimum mutations", "one letter"],
    },
  ],
  templates: [
    {
      id: "bfs-levels",
      title: "BFS by level (distance counted per layer)",
      description: "Process exactly one layer per outer iteration; the layer counter is the shortest distance.",
      skeleton: `from collections import deque

def bfs(start, goal) -> int:
    queue = deque([start])                  # FILL THIS IN: one start, or ALL sources for multi-source BFS
    seen = {start}                          # mark on ENQUEUE
    steps = 0

    while queue:
        for _ in range(len(queue)):         # process one full layer
            node = queue.popleft()
            if node == goal:                # FILL THIS IN: the target / stopping condition
                return steps
            for nxt in neighbors(node):     # FILL THIS IN: grid -> 4 directions; graph -> adj[node]
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append(nxt)
        steps += 1                          # finished a layer: one more step away
    return -1                               # goal unreachable`,
      time: "O(V + E)",
      space: "O(V)",
    },
    {
      id: "bfs-grid",
      title: "Grid BFS with bounds checking",
      description: "Same loop, with the neighbour function written out for a 2-D grid.",
      skeleton: `from collections import deque

def grid_bfs(grid: list[list[int]], sr: int, sc: int) -> int:
    rows, cols = len(grid), len(grid[0])
    queue = deque([(sr, sc)])
    seen = {(sr, sc)}
    steps = 0

    while queue:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            if is_goal(r, c):               # FILL THIS IN: what cell are we looking for?
                return steps
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen \\
                        and can_walk(grid[nr][nc]):    # FILL THIS IN: is the neighbour passable?
                    seen.add((nr, nc))
                    queue.append((nr, nc))
        steps += 1
    return -1`,
      time: "O(rows · cols)",
      space: "O(rows · cols)",
    },
  ],
  dataStructures: ["queue-deque", "graph", "binary-tree"],
  problems: [
    "binary-tree-level-order-traversal",
    "binary-tree-right-side-view",
    "number-of-islands",
    "rotting-oranges",
    "walls-and-gates",
    "word-ladder",
  ],
};

/* ====================================================================== */
/*  8. DFS / Union-Find / Topological Sort                                 */
/* ====================================================================== */
const graphConnectivity: Pattern = {
  id: "graph-connectivity",
  name: "DFS / Union-Find / Topological Sort",
  tagline: "Who is connected to whom, is there a cycle, and in what order must things happen?",
  why: "Connectivity questions are about groups and ordering, not shortest distance. DFS explores a whole component before moving on (islands, regions). Union-Find merges groups as edges arrive and answers 'same group?' instantly, and a duplicate edge reveals a cycle. Topological sort orders a directed graph of dependencies and fails exactly when there is a cycle.",
  watchOut:
    "Undirected graphs need edges in both directions; dependency graphs are DIRECTED. Loop over every node to cover disconnected components. In DFS cycle detection for directed graphs, track the current recursion path, not just 'visited'. Kahn's algorithm: if the output has fewer than n nodes, there is a cycle.",
  symptoms: [
    {
      id: "gc-components",
      clue: "Connected components, cycles, or dependencies",
      keywords: ["connected components", "islands", "provinces", "regions", "flood fill", "number of groups", "friend circles"],
    },
    {
      id: "gc-cycle",
      clue: "Detect a cycle, or check whether the edges form a valid tree",
      keywords: ["cycle", "redundant connection", "valid tree", "loop", "acyclic"],
    },
    {
      id: "gc-order",
      clue: "Dependencies / prerequisites / ordering constraints",
      keywords: ["prerequisites", "dependencies", "course schedule", "order", "topological", "alien dictionary", "build order"],
    },
    {
      id: "gc-merge",
      clue: "Merge groups that share something, then ask whether two items are connected",
      keywords: ["merge accounts", "same group", "union", "disjoint set", "equivalent", "similar"],
    },
  ],
  templates: [
    {
      id: "gc-dfs",
      title: "DFS over components (grid or graph)",
      description: "Start a DFS from every unvisited node; each start is one new component.",
      skeleton: `def count_components(nodes: list) -> int:
    seen = set()
    count = 0

    def dfs(node) -> None:
        seen.add(node)
        for nxt in neighbors(node):         # FILL THIS IN: graph -> adj[node]; grid -> 4 neighbours in bounds
            if nxt not in seen and is_valid(nxt):   # FILL THIS IN: skip water / blocked / wrong type
                dfs(nxt)

    for node in nodes:                      # loop over ALL nodes: the graph may be disconnected
        if node not in seen and is_valid(node):
            dfs(node)                       # explores one whole component
            count += 1
    return count`,
      time: "O(V + E)",
      space: "O(V) recursion",
    },
    {
      id: "gc-uf",
      title: "Union-Find (components and cycle detection)",
      description: "A union that finds both ends already connected means the edge closes a cycle.",
      skeleton: `def union_find_solve(n: int, edges: list[list[int]]):
    parent = list(range(n))                 # every node starts as its own group

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]   # path compression
            x = parent[x]
        return x

    components = n
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:                        # FILL THIS IN: already connected -> cycle / redundant edge
            continue                        # (or: return [a, b])
        parent[rb] = ra                     # FILL THIS IN: merge the two groups
        components -= 1                     # one fewer group per successful merge
    return components                       # FILL THIS IN: components, cycle edge, or connected(a, b)`,
      time: "O(E · α(n))",
      space: "O(n)",
    },
    {
      id: "gc-topo",
      title: "Topological sort (Kahn's algorithm)",
      description: "Repeatedly take nodes with no remaining prerequisites. Fewer than n results means a cycle.",
      skeleton: `from collections import defaultdict, deque

def topo_sort(n: int, prerequisites: list[list[int]]) -> list[int]:
    adj = defaultdict(list)
    indegree = [0] * n
    for course, pre in prerequisites:       # FILL THIS IN: which element is the "must come first" side
        adj[pre].append(course)             # edge: pre -> course
        indegree[course] += 1

    queue = deque(i for i in range(n) if indegree[i] == 0)   # nodes with no prerequisites
    order: list[int] = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in adj[node]:
            indegree[nxt] -= 1              # one prerequisite satisfied
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order if len(order) == n else [] # FILL THIS IN: what to return when a cycle exists`,
      time: "O(V + E)",
      space: "O(V + E)",
    },
  ],
  dataStructures: ["graph", "union-find", "queue-deque"],
  problems: [
    "number-of-islands",
    "max-area-of-island",
    "course-schedule",
    "course-schedule-ii",
    "redundant-connection",
    "number-of-connected-components-in-an-undirected-graph",
    "graph-valid-tree",
    "alien-dictionary",
  ],
};

/* ====================================================================== */
/*  9. Dynamic Programming                                                 */
/* ====================================================================== */
const dp: Pattern = {
  id: "dp",
  name: "Dynamic Programming",
  tagline: "Define a subproblem, write its recurrence, and never solve the same subproblem twice.",
  why: "If brute force recursion repeats the same calls (overlapping subproblems) and the best answer is built from best answers to smaller pieces (optimal substructure), cache the results. The only creative step is the STATE ('what do I need to know?') and the TRANSITION ('how does this answer come from smaller ones?'); the code is mechanical.",
  watchOut:
    "Write the state in words before coding: 'dp[i] = best answer using the first i items'. Pick correct base cases and initial values (0 vs infinity). Iterate in an order where dependencies are already computed. For 'min' problems, initialise with infinity and check unreachable states at the end.",
  symptoms: [
    {
      id: "dp-count",
      clue: "Count ways, min / max cost, overlapping subproblems",
      keywords: ["number of ways", "count ways", "distinct ways", "paths", "climbing stairs", "decode ways", "unique paths"],
    },
    {
      id: "dp-opt",
      clue: "Minimum / maximum cost, profit or length with choices at each step",
      keywords: ["minimum cost", "maximum profit", "fewest coins", "longest", "optimal", "min", "max", "best"],
    },
    {
      id: "dp-overlap",
      clue: "Naive recursion recomputes the same inputs (overlapping subproblems)",
      keywords: ["overlapping", "recursion repeats", "memoize", "fibonacci", "cache", "top-down"],
    },
    {
      id: "dp-take-skip",
      clue: "Each item is taken or skipped (knapsack, house robber, subsequences, string edit)",
      keywords: ["knapsack", "take or skip", "subsequence", "house robber", "partition", "edit distance", "word break"],
    },
  ],
  templates: [
    {
      id: "dp-1d",
      title: "Bottom-up 1-D DP (array of subproblems)",
      description: "`dp[i]` = best answer for the first i items / amount i. Fill it left to right.",
      skeleton: `def solve(nums: list[int], target: int) -> int:
    INF = float("inf")
    dp = [INF] * (target + 1)               # FILL THIS IN: size + "worst" initial value (INF, 0, or False)
    dp[0] = 0                               # FILL THIS IN: base case (empty / zero amount)

    for i in range(1, target + 1):
        for x in nums:                      # FILL THIS IN: the choices available at state i
            if i - x >= 0:
                dp[i] = min(dp[i], dp[i - x] + 1)   # FILL THIS IN: the recurrence (min / max / + / or)
    return dp[target] if dp[target] != INF else -1`,
      time: "O(target · choices)",
      space: "O(target)",
    },
    {
      id: "dp-memo",
      title: "Top-down memoization (recursion plus cache)",
      description: "Write the brute-force recursion first, then cache it on its state arguments.",
      skeleton: `from functools import lru_cache

def solve(nums: list[int]) -> int:
    n = len(nums)

    @lru_cache(maxsize=None)                # caches by the arguments of dfs
    def dfs(i: int) -> int:                 # FILL THIS IN: state parameters (i, j, remaining, ...)
        if i >= n:                          # FILL THIS IN: base case
            return 0
        take = nums[i] + dfs(i + 2)         # FILL THIS IN: choice A
        skip = dfs(i + 1)                   # FILL THIS IN: choice B
        return max(take, skip)              # combine the choices (max / min / sum)

    return dfs(0)`,
      time: "O(states · transitions)",
      space: "O(states)",
    },
    {
      id: "dp-2d",
      title: "Bottom-up 2-D DP (grid or two sequences)",
      description: "`dp[i][j]` depends on the neighbours above and to the left.",
      skeleton: `def solve_2d(a: str, b: str) -> int:
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]   # extra row/col = empty-prefix base case

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:        # FILL THIS IN: condition that decides the transition
                dp[i][j] = dp[i - 1][j - 1] + 1          # FILL THIS IN: transition when it holds
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])   # FILL THIS IN: transition otherwise
    return dp[m][n]`,
      time: "O(m · n)",
      space: "O(m · n)",
    },
  ],
  dataStructures: ["dynamic-array", "hash-map"],
  problems: [
    "climbing-stairs",
    "house-robber",
    "coin-change",
    "longest-increasing-subsequence",
    "word-break",
    "unique-paths",
    "longest-common-subsequence",
    "edit-distance",
  ],
};

/* ====================================================================== */
/*  10. Intervals                                                          */
/* ====================================================================== */
const intervals: Pattern = {
  id: "intervals",
  name: "Intervals (Sort by Start / End)",
  tagline: "Sort, then sweep once, comparing each interval only with the previous one.",
  why: "Once intervals are sorted by start, any overlap must be with the interval just before. Sort by END instead when you want to keep as many as possible (earliest finish = most room left). When you need to know how many overlap at once (rooms), a min-heap of end times or a sweep over start/end events does it.",
  watchOut:
    "Decide whether touching intervals ([1,2],[2,3]) overlap: that's the `<` vs `<=` in your comparison. Merge by extending the last interval's end with `max`, since the new interval might be entirely inside the previous one. Don't mutate the input if the problem says not to.",
  symptoms: [
    {
      id: "iv-overlap",
      clue: "Overlapping ranges or meeting schedules",
      keywords: ["overlapping", "merge intervals", "insert interval", "ranges", "union of ranges", "overlap"],
    },
    {
      id: "iv-meetings",
      clue: "Meeting schedules: can one person attend all, or how many rooms are needed",
      keywords: ["meeting rooms", "schedule", "calendar", "attend", "conflict", "rooms", "double booking"],
    },
    {
      id: "iv-remove",
      clue: "Remove the fewest intervals so none overlap (or choose the maximum non-overlapping set)",
      keywords: ["non-overlapping", "remove minimum", "activity selection", "maximum events", "erase"],
    },
    {
      id: "iv-query",
      clue: "Start / end pairs plus queries about which interval covers a point",
      keywords: ["cover", "contains point", "query", "smallest interval", "start and end", "[start, end]"],
    },
  ],
  templates: [
    {
      id: "iv-merge",
      title: "Sort by start and merge",
      description: "Compare each interval with the last merged one; either extend it or start a new one.",
      skeleton: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])      # FILL THIS IN: sort key (start for merge, end for "keep most")
    merged: list[list[int]] = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:       # FILL THIS IN: overlap test (<= touching counts, < does not)
            merged[-1][1] = max(merged[-1][1], end) # FILL THIS IN: how two overlapping intervals combine
        else:
            merged.append([start, end])     # gap: begin a new interval
    return merged`,
      time: "O(n log n)",
      space: "O(n)",
    },
    {
      id: "iv-rooms",
      title: "Sort by start + min-heap of end times (rooms needed)",
      description: "The heap holds the end times of meetings in progress; its size is the number of rooms in use.",
      skeleton: `import heapq

def min_rooms(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[0])      # process meetings in order of start time
    ends: list[int] = []                    # min-heap: earliest finishing meeting on top

    for start, end in intervals:
        if ends and ends[0] <= start:       # FILL THIS IN: can we reuse the room that frees up first?
            heapq.heappop(ends)             # that meeting is over: free its room
        heapq.heappush(ends, end)           # FILL THIS IN: occupy a room until this meeting's end
    return len(ends)                        # rooms in use at the peak`,
      time: "O(n log n)",
      space: "O(n)",
    },
    {
      id: "iv-greedy",
      title: "Sort by end: keep the maximum non-overlapping set",
      description: "Finishing earliest leaves the most room. Count how many you must drop.",
      skeleton: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[1])      # FILL THIS IN: sort by END for the greedy choice
    kept_end = float("-inf")
    removed = 0

    for start, end in intervals:
        if start >= kept_end:               # FILL THIS IN: no overlap with the last kept interval
            kept_end = end                  # keep it; the frontier moves to its end
        else:
            removed += 1                    # overlaps: drop this one (it ends later than kept_end)
    return removed`,
      time: "O(n log n)",
      space: "O(1)",
    },
  ],
  dataStructures: ["dynamic-array", "heap"],
  problems: [
    "insert-interval",
    "merge-intervals",
    "non-overlapping-intervals",
    "meeting-rooms",
    "meeting-rooms-ii",
    "minimum-interval-to-include-each-query",
  ],
};

/* ====================================================================== */
/*  Registry                                                               */
/* ====================================================================== */
export const PATTERNS: Pattern[] = [
  binarySearch,
  slidingWindow,
  twoPointers,
  stackPattern,
  heapPattern,
  backtracking,
  bfs,
  graphConnectivity,
  dp,
  intervals,
];

export const PATTERN_BY_ID: Record<PatternId, Pattern> = Object.fromEntries(
  PATTERNS.map((p) => [p.id, p]),
) as Record<PatternId, Pattern>;

/** Marker the UI looks for to highlight the lines that change per problem. */
export const FILL_MARKER = "FILL THIS IN";
