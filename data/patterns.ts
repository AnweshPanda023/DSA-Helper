import type { Pattern, PatternGroup, PatternId, Symptom, TemplateVariant } from "@/types/dsa";
import { PATTERN_VISUAL } from "./pattern-visuals";

/**
 * In template skeletons, a line ending in `# FILL THIS IN: ...` is one that changes
 * from problem to problem (the UI highlights it). Other comments explain the fixed
 * scaffolding and are stripped by "Hide Comments".
 */
export const FILL_MARKER = "FILL THIS IN";

export const PATTERN_GROUPS: PatternGroup[] = [
  { id: "arrays-hashing", name: "Arrays & Hashing", blurb: "Trade memory for speed: remember what you have seen." },
  { id: "two-pointers", name: "Two Pointers", blurb: "Two indexes move so you never re-check a discarded pair." },
  { id: "sliding-window", name: "Sliding Window", blurb: "Reuse the overlap between neighbouring subarrays." },
  { id: "stack", name: "Stack", blurb: "The most recent unfinished thing gets finished first." },
  { id: "binary-search", name: "Binary Search", blurb: "Halve the space with one yes/no question." },
  { id: "graphs", name: "Graphs & Grids", blurb: "Nodes, neighbours and a visited set." },
  { id: "trees-tries", name: "Trees & Tries", blurb: "Recursion on children, or a queue per level." },
  { id: "heaps", name: "Heaps", blurb: "Always know the smallest or largest right now." },
  { id: "backtracking", name: "Backtracking", blurb: "Choose, explore, un-choose." },
  { id: "dp", name: "Dynamic Programming", blurb: "Solve each subproblem once." },
  { id: "intervals-greedy", name: "Intervals & Greedy", blurb: "Sort first; the sort key is the whole trick." },
];

const s = (id: string, clue: string, ...keywords: string[]): Symptom => ({ id, clue, keywords });
const t = (
  id: string,
  title: string,
  description: string,
  time: string,
  space: string,
  skeleton: string,
): TemplateVariant => ({ id, title, description, time, space, skeleton });

const RAW_PATTERNS: Omit<Pattern, "visualId">[] = [
  /* ------------------------------ Arrays & Hashing ------------------------------ */
  {
    id: "frequency-map",
    group: "arrays-hashing",
    name: "Frequency Map",
    description: "Count how often each thing appears, then answer questions from the counts instead of rescanning the input.",
    whenToUse: ["Anagrams or “same letters”", "Most / least frequent item", "Group items that share a signature"],
    tip: "Same counts = same thing.",
    tricks: ["`Counter(a) == Counter(b)` is a full anagram check.", "Group anagrams by `tuple(sorted(word))` or a 26-slot count tuple.", "For top-K frequent, bucket by count to get O(n)."],
    watchOut: "Lists and dicts can't be dictionary keys. Convert to a tuple or string first.",
    symptoms: [
      s("fm-anagram", "Anagrams, same characters, or grouping by composition", "anagram", "group", "letters", "permutation of"),
      s("fm-count", "“Most frequent”, “appears more than”, or counting occurrences", "frequency", "count", "majority", "occurrences"),
    ],
    templates: [
      t("fm-group", "Group by signature", "Build one key per item so equal items collide.", "O(n · k)", "O(n · k)", `from collections import defaultdict

def group_by_signature(items: list[str]) -> list[list[str]]:
    groups = defaultdict(list)              # signature -> members
    for item in items:
        key = "".join(sorted(item))         # FILL THIS IN: what makes two items "the same"
        groups[key].append(item)            # FILL THIS IN: what to store (item, index, count)
    return list(groups.values())`),
    ],
    dataStructures: ["hash-map"],
    problems: ["valid-anagram", "group-anagrams", "top-k-frequent-elements"],
  },
  {
    id: "prefix-sum",
    group: "arrays-hashing",
    name: "Prefix Sum",
    description: "Keep a running total. The sum of any slice is one total minus an earlier one, so you never add the same numbers twice.",
    whenToUse: ["Many range-sum queries", "Count subarrays with sum K (negatives allowed)", "Product or sum of everything except self"],
    tip: "Slice sum = now − before.",
    tricks: ["Seed the map with `{0: 1}` so slices starting at index 0 count.", "Look up `running - k` BEFORE adding the current total.", "Use a left pass and a right pass for “except self”."],
    watchOut: "Sliding window breaks when negatives are allowed. Use a prefix sum plus hash map instead.",
    symptoms: [
      s("ps-k", "Count subarrays whose sum equals K", "subarray sum", "equals k", "negative numbers", "prefix"),
      s("ps-range", "Repeated range-sum queries, or “product except self”", "range sum", "query", "except self", "running total"),
    ],
    templates: [
      t("ps-count", "Count subarrays with a target sum", "A hash map of earlier totals finds every valid start in O(1).", "O(n)", "O(n)", `def count_subarrays(nums: list[int], k: int) -> int:
    seen = {0: 1}                           # total -> how many times it occurred
    running = total = 0
    for x in nums:
        running += x                        # FILL THIS IN: what accumulates (sum, xor, parity)
        total += seen.get(running - k, 0)   # FILL THIS IN: which earlier total completes a match
        seen[running] = seen.get(running, 0) + 1
    return total`),
    ],
    dataStructures: ["hash-map", "dynamic-array"],
    problems: ["product-of-array-except-self"],
  },
  {
    id: "hash-set",
    group: "arrays-hashing",
    name: "Hash Set O(1) Lookup",
    description: "Put values in a set so “have I seen this?” costs O(1) instead of a linear scan.",
    whenToUse: ["Detect duplicates", "Check membership inside a loop", "Find sequence starts"],
    tip: "Asking “is it there?” twice? Make a set.",
    tricks: ["`len(set(nums)) != len(nums)` detects duplicates.", "Start counting a run only when `x - 1` is missing.", "For pairs, check the complement before adding."],
    watchOut: "A set loses order and duplicates. If you need indexes or counts, use a dict.",
    symptoms: [
      s("hs-dup", "Duplicates, “seen before”, or O(1) membership", "duplicate", "seen", "unique", "contains"),
      s("hs-seq", "Longest consecutive run in an unsorted array, in O(n)", "consecutive", "sequence", "unsorted"),
    ],
    templates: [
      t("hs-run", "Only start from sequence heads", "Each number is visited by one inner walk, so the total stays linear.", "O(n)", "O(n)", `def longest_chain(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:             # FILL THIS IN: how to recognise the START of a chain
            end = x
            while end + 1 in values:        # FILL THIS IN: how to step to the next link
                end += 1
            best = max(best, end - x + 1)
    return best`),
    ],
    dataStructures: ["hash-map"],
    problems: ["contains-duplicate", "two-sum", "longest-consecutive-sequence"],
  },

  /* -------------------------------- Two Pointers -------------------------------- */
  {
    id: "opposite-ends",
    group: "two-pointers",
    name: "Opposite Ends",
    description: "Start one pointer at each end and move inward. Each comparison proves one end can never be part of the answer.",
    whenToUse: ["Pairs or triplets in a sorted array", "Palindrome checks", "Maximise area between two bars"],
    tip: "Too small? Move left up. Too big? Move right down.",
    tricks: ["For 3Sum, fix one value and run two pointers on the rest.", "Skip equal neighbours to avoid duplicate answers.", "For water/area, always move the shorter side."],
    watchOut: "Pair-sum pointer moves only work when the array is sorted, and sorting loses original indexes.",
    symptoms: [
      s("tp-pairs", "Pairs / triplets in a sorted array, or a palindrome", "pair", "triplet", "3sum", "sorted", "palindrome"),
      s("tp-area", "Maximise area or water between two bars", "container", "water", "area", "height"),
    ],
    templates: [
      t("tp-opposite", "Converging pointers", "Move inward based on how the current pair compares to the goal.", "O(n)", "O(1)", `def two_pointer_pairs(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1                 # nums must be sorted
    while l < r:
        current = nums[l] + nums[r]         # FILL THIS IN: the value of this pair
        if current == target:               # FILL THIS IN: the goal condition
            return [l, r]
        if current < target:                # FILL THIS IN: which side must move to improve
            l += 1
        else:
            r -= 1
    return []`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["valid-palindrome", "two-sum-ii-input-array-is-sorted", "3sum", "container-with-most-water", "trapping-rain-water"],
  },
  {
    id: "fast-slow",
    group: "two-pointers",
    name: "Fast & Slow Pointers",
    description: "One pointer takes one step, the other two. In a loop they collide; in a straight list the slow one ends in the middle.",
    whenToUse: ["Cycle detection", "Find the middle node", "Find where a cycle begins"],
    tip: "Tortoise and hare: if they meet, it loops.",
    tricks: ["To find the cycle start, reset one pointer to head and step both by one.", "Arrays with values in [1, n] behave like linked lists (find the duplicate).", "For k-th from the end, give one pointer a k-step head start."],
    watchOut: "Check `fast and fast.next` before jumping two steps.",
    symptoms: [
      s("fs-cycle", "Detect a cycle in a linked list or number sequence", "cycle", "loop", "happy number", "duplicate number"),
      s("fs-middle", "Find the middle or k-th from the end in one pass", "middle", "one pass", "kth from end", "linked list"),
    ],
    templates: [
      t("fs-cycle", "Detect and locate a cycle", "Phase one finds a meeting point; phase two finds the entrance.", "O(n)", "O(1)", `def cycle_start(head):
    slow = fast = head                      # FILL THIS IN: the starting node or value
    while fast and fast.next:
        slow = slow.next                    # FILL THIS IN: what "one step" means here
        fast = fast.next.next               # two steps
        if slow is fast:
            slow = head
            while slow is not fast:         # equal speeds now meet at the entrance
                slow, fast = slow.next, fast.next
            return slow                     # FILL THIS IN: what to return (node, value, True)
    return None`),
    ],
    dataStructures: ["linked-list"],
    problems: ["linked-list-cycle", "find-the-duplicate-number", "happy-number", "reorder-list"],
  },

  /* ------------------------------- Sliding Window ------------------------------- */
  {
    id: "fixed-window",
    group: "sliding-window",
    name: "Fixed-Size Window",
    description: "The window is always K wide. Each step adds the new element and removes the one that fell off.",
    whenToUse: ["Every subarray of size K", "Max average or sum of K items", "Permutation / anagram inside a string"],
    tip: "One in, one out.",
    tricks: ["Start recording once `right >= k - 1`.", "Compare two 26-slot count arrays for anagram windows.", "For the maximum of each window, use a monotonic deque."],
    watchOut: "Remove `items[right - k]`, not `items[right - k + 1]`.",
    symptoms: [s("fw-k", "Fixed-size window of K elements", "size k", "every k", "average of k", "permutation in string", "window maximum")],
    templates: [
      t("fw-basic", "Slide a window of width k", "Maintain a running summary of exactly k items.", "O(n)", "O(1)", `def best_window(nums: list[int], k: int) -> int:
    window = 0                              # running summary of the current k items
    best = float("-inf")
    for right, x in enumerate(nums):
        window += x                         # FILL THIS IN: add the entering element
        if right >= k:
            window -= nums[right - k]       # FILL THIS IN: remove the leaving element
        if right >= k - 1:
            best = max(best, window)        # FILL THIS IN: what to record for a full window
    return best`),
    ],
    dataStructures: ["dynamic-array", "queue-deque"],
    problems: ["permutation-in-string", "sliding-window-maximum"],
  },
  {
    id: "variable-window",
    group: "sliding-window",
    name: "Variable Shrink / Expand",
    description: "Grow the window on the right. When it breaks a rule, shrink from the left until it is legal again.",
    whenToUse: ["Longest substring under a constraint", "Shortest subarray reaching a target", "At most K distinct items"],
    tip: "Expand to explore, shrink to repair.",
    tricks: ["Longest: record after the `while` loop.", "Shortest: record inside the `while` loop.", "Exactly K = atMost(K) − atMost(K − 1)."],
    watchOut: "Shrink with `while`, not `if`: one new element can require several removals.",
    symptoms: [
      s("vw-contiguous", "Contiguous subarray / substring + longest, shortest, or sum", "subarray", "substring", "contiguous", "longest", "shortest", "sum"),
      s("vw-distinct", "No repeats, at most K distinct, or smallest window containing all", "distinct", "repeating", "at most", "minimum window", "replacement"),
    ],
    templates: [
      t("vw-longest", "Longest valid window", "Shrink while invalid, then record.", "O(n)", "O(k)", `def longest_valid(s: str) -> int:
    left = best = 0
    state: dict[str, int] = {}              # FILL THIS IN: what the window tracks
    for right, ch in enumerate(s):
        state[ch] = state.get(ch, 0) + 1
        while state[ch] > 1:                # FILL THIS IN: when the window is INVALID
            state[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`),
      t("vw-shortest", "Shortest window that satisfies", "Record while valid, then keep shrinking.", "O(n)", "O(1)", `def shortest_reaching(nums: list[int], target: int) -> int:
    left = total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x                          # FILL THIS IN: add the entering element
        while total >= target:              # FILL THIS IN: when the window is GOOD ENOUGH
            best = min(best, right - left + 1)
            total -= nums[left]             # FILL THIS IN: remove the leaving element
            left += 1
    return 0 if best == float("inf") else best`),
    ],
    dataStructures: ["dynamic-array", "hash-map"],
    problems: ["longest-substring-without-repeating-characters", "longest-repeating-character-replacement", "minimum-window-substring", "best-time-to-buy-and-sell-stock"],
  },

  /* ------------------------------------ Stack ----------------------------------- */
  {
    id: "matching-brackets",
    group: "stack",
    name: "Matching Brackets",
    description: "Push every opener. Each closer must match the opener on top, which is the most recent unfinished one.",
    whenToUse: ["Validate nested brackets or tags", "Evaluate expressions", "Decode nested strings"],
    tip: "Last opened, first closed.",
    tricks: ["Map closer → opener for a three-line check.", "In Reverse Polish Notation, the first pop is the RIGHT operand.", "Min Stack: store `(value, min_so_far)` pairs."],
    watchOut: "Return `not stack` at the end: leftover openers are invalid.",
    symptoms: [s("mb-nested", "Nested brackets, matching pairs, or evaluating an expression", "parentheses", "brackets", "balanced", "nested", "polish", "decode")],
    templates: [
      t("mb-valid", "Match openers and closers", "Each closer consumes exactly one opener.", "O(n)", "O(n)", `def is_balanced(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}  # FILL THIS IN: closer -> opener
    stack: list[str] = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)                # FILL THIS IN: what to push for everything else
    return not stack`),
    ],
    dataStructures: ["stack"],
    problems: ["valid-parentheses", "min-stack", "evaluate-reverse-polish-notation", "generate-parentheses"],
  },
  {
    id: "monotonic-stack",
    group: "stack",
    name: "Monotonic Stack",
    description: "Keep indexes still waiting for an answer, sorted by value. A new element that breaks the order answers everyone it pops.",
    whenToUse: ["Next greater or smaller element", "Days until a warmer temperature", "Largest rectangle in a histogram"],
    tip: "Popping = “I found your answer”.",
    tricks: ["Store indexes, not values, so you can compute distances.", "Decreasing stack finds next GREATER; increasing finds next SMALLER.", "Append a 0 sentinel to flush a histogram stack."],
    watchOut: "`<` versus `<=` decides how equal values behave.",
    symptoms: [
      s("ms-next", "Next greater / smaller element, or nested brackets", "next greater", "next smaller", "warmer", "stock span"),
      s("ms-hist", "Largest rectangle bounded by the nearest smaller bars", "histogram", "rectangle", "nearest smaller"),
    ],
    templates: [
      t("ms-next", "Next greater element", "Each index is pushed once and popped once.", "O(n)", "O(n)", `def next_greater(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)               # FILL THIS IN: default for "no answer"
    stack: list[int] = []                   # indexes waiting, values decreasing
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:    # FILL THIS IN: when x resolves the top
            j = stack.pop()
            result[j] = x                   # FILL THIS IN: record value x, or distance i - j
        stack.append(i)
    return result`),
    ],
    dataStructures: ["stack"],
    problems: ["daily-temperatures", "car-fleet", "largest-rectangle-in-histogram"],
  },

  /* -------------------------------- Binary Search ------------------------------- */
  {
    id: "binary-search-classic",
    group: "binary-search",
    name: "Classic Sorted Search",
    description: "Look at the middle of a sorted range and throw away the half that cannot contain the target.",
    whenToUse: ["Sorted array lookup", "Rotated sorted array", "Sorted 2D matrix"],
    tip: "Sorted + find = halve.",
    tricks: ["Closed range `[lo, hi]` pairs with `while lo <= hi`.", "In a rotated array, one half is always sorted: check which.", "Treat an m×n sorted matrix as one array using `divmod(mid, n)`."],
    watchOut: "`lo = mid` without `+ 1` can loop forever.",
    symptoms: [
      s("bs-sorted", "Sorted array or monotonic search space", "sorted", "ascending", "monotonic", "find target", "log n"),
      s("bs-rotated", "Rotated sorted array, or a sorted matrix", "rotated", "matrix", "pivot"),
    ],
    templates: [
      t("bs-exact", "Find an exact target", "Closed interval with early exit.", "O(log n)", "O(1)", `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1               # both ends are still candidates
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:             # FILL THIS IN: the "found it" condition
            return mid
        if nums[mid] < target:              # FILL THIS IN: which half to discard
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["binary-search", "search-a-2d-matrix", "find-minimum-in-rotated-sorted-array", "search-in-rotated-sorted-array"],
  },
  {
    id: "binary-search-answer",
    group: "binary-search",
    name: "Binary Search on the Answer",
    description: "Don't search the input; search the range of possible answers. Test one guess, then discard everything on the wrong side.",
    whenToUse: ["Smallest speed / capacity that works", "Minimise the maximum", "A guess is easy to verify"],
    tip: "Can't compute it? Guess it and check.",
    tricks: ["Write `feasible(x)` first; the search itself never changes.", "`lo` = smallest sensible answer, `hi` = one that surely works.", "Ceiling division: `(a + b - 1) // b`."],
    watchOut: "`feasible` must flip exactly once from False to True, or binary search is invalid.",
    symptoms: [s("bsa-min", "Smallest capacity / speed / days such that it still works", "minimum", "capacity", "speed", "within h hours", "minimise maximum")],
    templates: [
      t("bsa-first", "First feasible value", "Find the leftmost True.", "O(n log R)", "O(1)", `def smallest_feasible(piles: list[int], h: int) -> int:
    def feasible(speed: int) -> bool:
        return sum((p + speed - 1) // speed for p in piles) <= h   # FILL THIS IN: is this guess good enough?

    lo, hi = 1, max(piles)                  # FILL THIS IN: answer range
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid                        # mid works: keep it
        else:
            lo = mid + 1                    # mid fails: discard it
    return lo`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["koko-eating-bananas", "median-of-two-sorted-arrays"],
  },

  /* ------------------------------- Graphs & Grids ------------------------------- */
  {
    id: "grid-traversal",
    group: "graphs",
    name: "2D Grid DFS / BFS",
    description: "Every cell is a node and its neighbours are the edges. DFS floods a region; BFS finds the fewest steps.",
    whenToUse: ["Islands and regions (DFS or BFS)", "Shortest path in a grid (BFS)", "Spreading from many sources (BFS)"],
    tip: "DFS to fill, BFS for fewest.",
    tricks: ["Check bounds BEFORE reading the cell.", "Mark visited when you push, not when you pop.", "Multi-source: enqueue every source before the loop."],
    watchOut: "Negative indexes wrap around silently in Python, and deep recursive DFS can hit the recursion limit.",
    symptoms: [
      s("gt-island", "Islands, regions, or flood fill on a grid", "island", "flood", "region", "grid", "area"),
      s("gt-shortest", "Shortest path in an unweighted grid / graph", "shortest path", "minimum steps", "matrix", "maze", "rotting"),
    ],
    templates: [
      t("gt-dfs", "Island flood fill (DFS)", "Sink each cell as you visit it.", "O(R · C)", "O(R · C)", `def count_regions(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def dfs(r: int, c: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":   # FILL THIS IN: cells to skip
            return
        grid[r][c] = "0"                    # FILL THIS IN: mark visited (in place or in a set)
        for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            dfs(r + dr, c + dc)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1                  # FILL THIS IN: what each new region contributes
                dfs(r, c)
    return count`),
      t("gt-bfs", "Shortest path (BFS)", "The first time you reach the goal is the fewest steps.", "O(R · C)", "O(R · C)", `from collections import deque

def shortest_path(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[rows - 1][cols - 1]:
        return -1
    queue = deque([(0, 0, 1)])              # FILL THIS IN: start cell(s) and starting distance
    seen = {(0, 0)}
    while queue:
        r, c, dist = queue.popleft()
        if (r, c) == (rows - 1, cols - 1):  # FILL THIS IN: goal test
            return dist
        for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)):   # FILL THIS IN: 4 or 8 directions
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and grid[nr][nc] == 0:
                seen.add((nr, nc))
                queue.append((nr, nc, dist + 1))
    return -1`),
    ],
    dataStructures: ["graph", "queue-deque"],
    problems: ["number-of-islands", "max-area-of-island", "rotting-oranges", "walls-and-gates", "surrounded-regions", "word-ladder"],
  },
  {
    id: "graph-representation",
    group: "graphs",
    name: "Adjacency List vs Matrix",
    description: "Turn an edge list into a structure you can traverse. A list stores each node's neighbours; a matrix stores a yes/no for every pair.",
    whenToUse: ["Problem gives `n` and `edges`", "List for sparse graphs (the usual case)", "Matrix for dense graphs or constant-time edge checks"],
    tip: "Sparse → list. Dense → matrix.",
    tricks: ["`defaultdict(list)` avoids key checks.", "Undirected graphs need both directions.", "For weights, store `(neighbor, weight)` pairs."],
    watchOut: "A matrix costs O(V²) memory: 100,000 nodes means 10 billion cells.",
    symptoms: [s("gr-edges", "Input is n nodes plus a list of edges", "edges", "adjacency", "build graph", "connections", "neighbors")],
    templates: [
      t("gr-list", "Adjacency list from edges", "The default representation.", "O(V + E)", "O(V + E)", `from collections import defaultdict

def build_list(n: int, edges: list[list[int]]):
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)                    # FILL THIS IN: direction of the edge
        adj[v].append(u)                    # FILL THIS IN: delete for a directed graph
    return adj`),
      t("gr-matrix", "Adjacency matrix from edges", "Constant-time edge lookup.", "O(V² + E)", "O(V²)", `def build_matrix(n: int, edges: list[list[int]]) -> list[list[int]]:
    matrix = [[0] * n for _ in range(n)]    # never [[0] * n] * n (shared rows)
    for u, v in edges:
        matrix[u][v] = 1                    # FILL THIS IN: 1, or the edge weight
        matrix[v][u] = 1                    # FILL THIS IN: delete for a directed graph
    return matrix`),
    ],
    dataStructures: ["graph", "hash-map"],
    problems: ["clone-graph", "graph-valid-tree", "network-delay-time"],
  },
  {
    id: "topological-sort",
    group: "graphs",
    name: "Topological Sort (Kahn's BFS)",
    description: "Repeatedly take a task with no remaining prerequisites. If some task is never freed, there is a cycle.",
    whenToUse: ["Course prerequisites", "Build or task ordering", "Cycle detection in a directed graph"],
    tip: "Do what has zero blockers, then unblock others.",
    tricks: ["`indegree[x]` = number of unmet prerequisites.", "Processed count < n means a cycle.", "Level-by-level processing gives the minimum number of semesters."],
    watchOut: "Get the edge direction right: for `[a, b]` meaning “b before a”, the edge is b → a.",
    symptoms: [s("ts-deps", "Connected components, cycles, or dependencies", "prerequisites", "dependencies", "course schedule", "ordering", "topological", "cycle")],
    templates: [
      t("ts-kahn", "Kahn's algorithm", "BFS over zero-indegree nodes.", "O(V + E)", "O(V + E)", `from collections import deque

def topo_order(n: int, pairs: list[list[int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for a, b in pairs:
        adj[b].append(a)                    # FILL THIS IN: which side must come first
        indegree[a] += 1                    # FILL THIS IN: the node that is now blocked
    queue = deque(i for i in range(n) if indegree[i] == 0)
    order: list[int] = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in adj[node]:
            indegree[nxt] -= 1              # one prerequisite satisfied
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order if len(order) == n else [] # FILL THIS IN: answer (order, bool, level count)`),
    ],
    dataStructures: ["graph", "queue-deque"],
    problems: ["course-schedule", "course-schedule-ii", "alien-dictionary"],
  },
  {
    id: "union-find",
    group: "graphs",
    name: "Union-Find (Disjoint Set)",
    description: "Each group has one leader. Joining two groups points one leader at the other; two items are connected if they share a leader.",
    whenToUse: ["Count connected components", "Find the redundant edge", "Connectivity while edges arrive"],
    tip: "Same boss, same group.",
    tricks: ["Path compression plus union by size gives near O(1).", "Start with `components = n` and subtract on each real merge.", "A union of already-joined nodes reveals a cycle."],
    watchOut: "Union the ROOTS (`find(a)`, `find(b)`), never the raw nodes.",
    symptoms: [s("uf-comp", "Merge groups, then ask whether two items are connected", "union", "disjoint", "provinces", "redundant", "components", "merge accounts")],
    templates: [
      t("uf-basic", "Union-Find with path compression", "Count components and catch cycles.", "O(E · α(n))", "O(n)", `def solve(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))
    size = [1] * n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]   # path compression
            x = parent[x]
        return x

    components = n
    for a, b in edges:                      # FILL THIS IN: what creates an edge
        ra, rb = find(a), find(b)
        if ra == rb:
            continue                        # FILL THIS IN: cycle handling, e.g. return [a, b]
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        components -= 1
    return components                       # FILL THIS IN: the quantity asked for`),
    ],
    dataStructures: ["union-find"],
    problems: ["number-of-connected-components-in-an-undirected-graph", "redundant-connection", "graph-valid-tree", "min-cost-to-connect-all-points"],
  },

  /* -------------------------------- Trees & Tries ------------------------------- */
  {
    id: "tree-dfs",
    group: "trees-tries",
    name: "Tree DFS (Pre / In / Post)",
    description: "Recurse into both children. Where you do the work (before, between or after) decides the traversal order.",
    whenToUse: ["Pre-order: copy or serialise", "In-order: BST values in sorted order", "Post-order: combine child results (height, diameter)"],
    tip: "Pre = before, In = between, Post = after.",
    tricks: ["Return one thing upward and track the best in an outer variable.", "Pass bounds DOWN to validate a BST.", "Base case first: `if not node`."],
    watchOut: "A BST check must use inherited bounds, not only the direct children.",
    symptoms: [s("td-depth", "Depth, diameter, path sum, ancestor, or BST order", "tree", "depth", "diameter", "path sum", "ancestor", "bst", "kth smallest")],
    templates: [
      t("td-post", "Post-order: combine children", "Most tree problems are this shape.", "O(n)", "O(h)", `def solve(root) -> int:
    best = 0

    def dfs(node) -> int:
        nonlocal best
        if not node:
            return 0                        # FILL THIS IN: value of an empty tree
        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left + right)      # FILL THIS IN: answer that passes through this node
        return 1 + max(left, right)         # FILL THIS IN: what the parent needs from us

    dfs(root)
    return best`),
    ],
    dataStructures: ["binary-tree", "stack"],
    problems: ["invert-binary-tree", "maximum-depth-of-binary-tree", "diameter-of-binary-tree", "validate-binary-search-tree", "kth-smallest-element-in-a-bst"],
  },
  {
    id: "tree-bfs",
    group: "trees-tries",
    name: "BFS Level-Order",
    description: "Visit the tree one depth at a time using a queue.",
    whenToUse: ["Level-by-level output", "Right side view", "Nearest leaf or minimum depth"],
    tip: "Freeze the queue length: that's one level.",
    tricks: ["`for _ in range(len(queue))` isolates a level.", "Right view = last node of each level.", "Zigzag = reverse every other level."],
    watchOut: "Read `len(queue)` before the inner loop starts appending children.",
    symptoms: [s("tb-level", "Level-order traversal or “per depth” answers in a tree", "level order", "right side", "zigzag", "per level", "minimum depth")],
    templates: [
      t("tb-levels", "Process level by level", "One outer iteration per depth.", "O(n)", "O(w)", `from collections import deque

def level_order(root) -> list:
    if not root:
        return []
    queue = deque([root])
    result = []
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)          # FILL THIS IN: what to collect per node
            for child in (node.left, node.right):
                if child:
                    queue.append(child)
        result.append(level)                # FILL THIS IN: what to keep per level (all, last, max)
    return result`),
    ],
    dataStructures: ["binary-tree", "queue-deque"],
    problems: ["binary-tree-level-order-traversal", "binary-tree-right-side-view"],
  },
  {
    id: "trie",
    group: "trees-tries",
    name: "Trie Prefix Node",
    description: "A tree of characters. Words with the same prefix share a path, so a prefix check costs only the prefix length.",
    whenToUse: ["Autocomplete or startsWith", "Search many words in a grid", "Wildcard word search"],
    tip: "One node per letter, one flag per word.",
    tricks: ["Nested dicts with a `\"$\"` end marker are enough.", "Wildcard: try every child.", "Prune empty branches in Word Search II."],
    watchOut: "`search` needs the end flag; `startsWith` does not.",
    symptoms: [s("tr-prefix", "Prefix matching, autocomplete, or a dictionary of many words", "prefix", "startswith", "autocomplete", "dictionary", "wildcard")],
    templates: [
      t("tr-basic", "Insert and search", "Dictionary-of-dictionaries trie.", "O(L) per op", "O(total characters)", `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True                    # FILL THIS IN: what to store at a word end

    def find(self, prefix: str):
        node = self.root
        for ch in prefix:
            if ch not in node:              # FILL THIS IN: wildcard or pruning rule
                return None
            node = node[ch]
        return node                         # FILL THIS IN: search checks "$", startsWith does not`),
    ],
    dataStructures: ["trie", "hash-map"],
    problems: ["implement-trie-prefix-tree", "design-add-and-search-words-data-structure", "word-search-ii"],
  },

  /* ------------------------------------ Heaps ----------------------------------- */
  {
    id: "top-k",
    group: "heaps",
    name: "Top-K Elements",
    description: "Keep a heap of only K items. Whenever it grows past K, drop the weakest.",
    whenToUse: ["K largest, smallest, closest or most frequent", "K-th element of a stream", "n is much larger than K"],
    tip: "K largest → MIN-heap of size K.",
    tricks: ["`heap[0]` of that min-heap is the K-th largest.", "Negate values to simulate a max-heap.", "Push tuples `(score, item)`."],
    watchOut: "`heapq` is a min-heap only.",
    symptoms: [
      s("tk-top", "Top K / Kth largest / merge K sorted", "top k", "kth largest", "k closest", "most frequent"),
      s("tk-stream", "Kth largest element in a running stream", "stream", "kth", "online"),
    ],
    templates: [
      t("tk-bounded", "Bounded heap", "The heap never exceeds k.", "O(n log k)", "O(k)", `import heapq

def top_k(items: list[int], k: int) -> list[int]:
    heap: list[int] = []
    for item in items:
        heapq.heappush(heap, item)          # FILL THIS IN: push (score, item); negate to invert
        if len(heap) > k:
            heapq.heappop(heap)             # evict the weakest
    return heap                             # FILL THIS IN: the heap, or heap[0] for the K-th`),
    ],
    dataStructures: ["heap"],
    problems: ["kth-largest-element-in-a-stream", "k-closest-points-to-origin", "kth-largest-element-in-an-array", "top-k-frequent-elements", "task-scheduler"],
  },
  {
    id: "two-heaps",
    group: "heaps",
    name: "Two Heaps (Running Median)",
    description: "A max-heap holds the smaller half and a min-heap the larger half. The median sits on the tops.",
    whenToUse: ["Median of a data stream", "Balance two halves", "Sliding window median"],
    tip: "Two halves, two tops.",
    tricks: ["Push to one heap, move its top to the other, then rebalance.", "Keep the low heap equal or one larger.", "The low heap stores negated values."],
    watchOut: "Forgetting to negate on the way out of the max-heap.",
    symptoms: [s("th-median", "Median of numbers arriving one at a time", "median", "two halves", "stream")],
    templates: [
      t("th-median", "Running median", "Insert in O(log n), read in O(1).", "O(log n) per add", "O(n)", `import heapq

class MedianFinder:
    def __init__(self):
        self.low: list[int] = []            # max-heap via negation (smaller half)
        self.high: list[int] = []           # min-heap (larger half)

    def add(self, num: int) -> None:
        heapq.heappush(self.low, -num)      # FILL THIS IN: ordering key
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):  # FILL THIS IN: balance rule
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self) -> float:
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2   # FILL THIS IN: what to read off the tops`),
    ],
    dataStructures: ["heap"],
    problems: ["find-median-from-data-stream"],
  },
  {
    id: "k-way-merge",
    group: "heaps",
    name: "K-Way Merge",
    description: "Put the head of every sorted list in a heap. Pop the smallest, then push its successor.",
    whenToUse: ["Merge K sorted lists or arrays", "K-th smallest across sorted rows", "Merge sorted feeds"],
    tip: "Only the K heads can be next.",
    tricks: ["Include the list index in the tuple to break ties.", "Heap size stays at K.", "Divide-and-conquer pairwise merging is the alternative."],
    watchOut: "Tuples containing ListNodes crash on ties unless an index comes first.",
    symptoms: [s("kw-merge", "Merge K sorted lists / arrays", "merge k", "k sorted", "sorted lists")],
    templates: [
      t("kw-merge", "Merge K sorted arrays", "Total N elements, heap of size K.", "O(N log K)", "O(K)", `import heapq

def merge_k(lists: list[list[int]]) -> list[int]:
    heap = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]   # FILL THIS IN: key for each head
    heapq.heapify(heap)
    out: list[int] = []
    while heap:
        value, i, j = heapq.heappop(heap)
        out.append(value)                   # FILL THIS IN: consume the smallest
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))       # FILL THIS IN: successor from that source
    return out`),
    ],
    dataStructures: ["heap", "linked-list"],
    problems: ["merge-k-sorted-lists", "design-twitter"],
  },

  /* -------------------------------- Backtracking -------------------------------- */
  {
    id: "subsets",
    group: "backtracking",
    name: "Subsets",
    description: "For each element decide to include it or not. Every node of the decision tree is a valid subset.",
    whenToUse: ["All subsets / power set", "Choose any number of items", "Partition a string into pieces"],
    tip: "Choose → Explore → Un-choose.",
    tricks: ["Record at every call, not only at leaves.", "Recurse with `i + 1`.", "Sort and skip `nums[i] == nums[i-1]` when `i > start`."],
    watchOut: "Append `path[:]`, a copy. Appending `path` stores a reference that later empties.",
    symptoms: [s("su-all", "All combinations, permutations, or subsets", "subsets", "power set", "all possible", "combinations", "partition")],
    templates: [
      t("su-basic", "Subsets", "A start index prevents reordered duplicates.", "O(n · 2ⁿ)", "O(n)", `def subsets(nums: list[int]) -> list[list[int]]:
    result, path = [], []

    def dfs(start: int) -> None:
        result.append(path[:])              # FILL THIS IN: when to record an answer
        for i in range(start, len(nums)):
            path.append(nums[i])            # choose
            dfs(i + 1)                      # FILL THIS IN: where the next choice starts
            path.pop()                      # un-choose

    dfs(0)
    return result`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["subsets", "subsets-ii", "palindrome-partitioning"],
  },
  {
    id: "permutations",
    group: "backtracking",
    name: "Permutations",
    description: "Order matters, so every position may take any element not used yet.",
    whenToUse: ["All orderings", "Arrange items under constraints", "Place queens row by row"],
    tip: "Order matters → used[] instead of start.",
    tricks: ["Keep a `used` array.", "With duplicates, sort and skip a twin whose earlier copy is unused.", "N-Queens: track columns and both diagonals in sets."],
    watchOut: "Undo BOTH the path and the used flag.",
    symptoms: [s("pe-order", "Every ordering or arrangement", "permutations", "arrangements", "order matters", "n-queens")],
    templates: [
      t("pe-basic", "Permutations", "Loop from zero and skip used items.", "O(n · n!)", "O(n)", `def permutations(nums: list[int]) -> list[list[int]]:
    result, path = [], []
    used = [False] * len(nums)

    def dfs() -> None:
        if len(path) == len(nums):          # FILL THIS IN: completion rule
            result.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:                     # FILL THIS IN: pruning rule
                continue
            used[i] = True
            path.append(x)
            dfs()
            path.pop()
            used[i] = False

    dfs()
    return result`),
    ],
    dataStructures: ["dynamic-array", "hash-map"],
    problems: ["permutations", "n-queens", "letter-combinations-of-a-phone-number"],
  },
  {
    id: "combination-sum",
    group: "backtracking",
    name: "Combination Sum",
    description: "Pick numbers until the remaining target hits zero; stop as soon as it can't.",
    whenToUse: ["Items adding to a target", "Reuse allowed or not", "Count is small enough to enumerate"],
    tip: "Carry the remainder down.",
    tricks: ["Reuse allowed → recurse with `i`; otherwise `i + 1`.", "Sort, then `break` when a candidate exceeds the remainder.", "Skip twins at the same depth."],
    watchOut: "If you only need the COUNT or the minimum, use DP instead.",
    symptoms: [s("cs-target", "List every way to reach a target sum", "combination sum", "target", "unlimited", "reuse")],
    templates: [
      t("cs-basic", "Combination sum", "Sorted candidates allow early break.", "O(exponential)", "O(target)", `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    result, path = [], []

    def dfs(start: int, remain: int) -> None:
        if remain == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            x = candidates[i]
            if x > remain:                  # FILL THIS IN: prune condition
                break
            path.append(x)
            dfs(i, remain - x)              # FILL THIS IN: i = reuse, i + 1 = use once
            path.pop()

    dfs(0, target)
    return result`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["combination-sum", "combination-sum-ii"],
  },

  /* ----------------------------- Dynamic Programming ---------------------------- */
  {
    id: "dp-1d",
    group: "dp",
    name: "1D DP",
    description: "The answer at position i depends on a few earlier positions. Compute left to right and remember.",
    whenToUse: ["Climbing Stairs, House Robber", "Count ways or min/max cost along a line", "Coin change"],
    tip: "Say dp[i] in words first.",
    tricks: ["If only the last two values are used, keep two variables.", "Use infinity for “unreachable” in min problems.", "`dp[0]` is the empty case."],
    watchOut: "Greedy fails on many coin sets; DP checks every choice.",
    symptoms: [s("d1-ways", "Count ways, min / max cost, overlapping subproblems", "number of ways", "minimum cost", "fewest coins", "climbing", "house robber")],
    templates: [
      t("d1-rolling", "Rolling two variables", "House Robber shape.", "O(n)", "O(1)", `def solve(nums: list[int]) -> int:
    two_back, one_back = 0, 0               # FILL THIS IN: base cases
    for x in nums:
        current = max(one_back, two_back + x)   # FILL THIS IN: the recurrence
        two_back, one_back = one_back, current
    return one_back`),
      t("d1-amount", "Unbounded choices per amount", "Coin Change shape.", "O(amount · k)", "O(amount)", `def fewest(coins: list[int], amount: int) -> int:
    dp = [0] + [float("inf")] * amount      # FILL THIS IN: base case and "worst" value
    for a in range(1, amount + 1):
        for c in coins:                     # FILL THIS IN: choices at this state
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)   # FILL THIS IN: combine
    return dp[amount] if dp[amount] != float("inf") else -1`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["climbing-stairs", "house-robber", "coin-change", "word-break", "decode-ways"],
  },
  {
    id: "dp-grid",
    group: "dp",
    name: "2D Grid DP",
    description: "Each cell is built from its top and left neighbours, filled row by row.",
    whenToUse: ["Paths moving only right or down", "Minimum path sum", "Count routes around obstacles"],
    tip: "Cell = from above + from left.",
    tricks: ["One row of memory is enough.", "First row and column are the base cases.", "If moves go in all four directions, it is BFS or Dijkstra, not this."],
    watchOut: "`[[0] * n] * m` creates aliased rows.",
    symptoms: [s("dg-paths", "Paths in a grid moving only right or down", "unique paths", "minimum path sum", "right or down", "grid dp")],
    templates: [
      t("dg-row", "One rolling row", "`row[c]` is the cell above; `row[c-1]` is the cell to the left.", "O(R · C)", "O(C)", `def grid_dp(rows: int, cols: int) -> int:
    row = [1] * cols                        # FILL THIS IN: first-row base case
    for _ in range(1, rows):
        for c in range(1, cols):
            row[c] = row[c] + row[c - 1]    # FILL THIS IN: combine above and left (+, min, max)
    return row[-1]`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["unique-paths", "longest-increasing-path-in-a-matrix"],
  },
  {
    id: "dp-knapsack",
    group: "dp",
    name: "Knapsack / Subsequence",
    description: "Take it or skip it. For two strings, match the last characters or drop one of them.",
    whenToUse: ["Subset reaching a sum", "Longest common subsequence", "Edit distance"],
    tip: "Take or skip; match or move.",
    tricks: ["0/1 knapsack: iterate capacity DOWNWARD.", "Unbounded: iterate upward.", "Add an extra row and column for the empty prefix."],
    watchOut: "Iterating capacity upward in 0/1 knapsack reuses an item.",
    symptoms: [
      s("dk-take", "Each item is taken or skipped to reach a capacity or sum", "knapsack", "partition", "target sum", "take or skip"),
      s("dk-seq", "Compare two sequences: common subsequence or edit distance", "subsequence", "edit distance", "two strings", "lcs"),
    ],
    templates: [
      t("dk-01", "0/1 subset sum", "Downward loop uses each item once.", "O(n · target)", "O(target)", `def can_reach(nums: list[int], target: int) -> bool:
    dp = [True] + [False] * target          # FILL THIS IN: base case
    for x in nums:
        for cap in range(target, x - 1, -1):    # downward: each item used once
            dp[cap] = dp[cap] or dp[cap - x]    # FILL THIS IN: take-or-skip rule
    return dp[target]`),
      t("dk-lcs", "Two-sequence table", "LCS shape.", "O(m · n)", "O(m · n)", `def lcs(a: str, b: str) -> int:
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1             # FILL THIS IN: on a match
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # FILL THIS IN: on a mismatch
    return dp[-1][-1]`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["partition-equal-subset-sum", "longest-common-subsequence", "edit-distance", "target-sum", "longest-increasing-subsequence"],
  },

  /* ----------------------------- Intervals & Greedy ----------------------------- */
  {
    id: "sort-by-start",
    group: "intervals-greedy",
    name: "Sort by Start",
    description: "After sorting by start, an interval can only overlap the one you are currently building.",
    whenToUse: ["Merge or insert intervals", "Meeting room conflicts", "Rooms needed (with a heap of end times)"],
    tip: "Merging? Sort by START.",
    tricks: ["Extend with `max(end, last_end)`.", "Rooms = size of a min-heap of end times.", "Decide whether touching intervals overlap."],
    watchOut: "A later interval can be fully inside the previous one, so don't just overwrite the end.",
    symptoms: [s("ss-merge", "Overlapping ranges or meeting schedules", "overlap", "merge", "insert interval", "meeting rooms", "calendar")],
    templates: [
      t("ss-merge", "Merge intervals", "One sweep after sorting.", "O(n log n)", "O(n)", `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])      # FILL THIS IN: sort key
    merged: list[list[int]] = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:       # FILL THIS IN: overlap test
            merged[-1][1] = max(merged[-1][1], end) # FILL THIS IN: how to combine
        else:
            merged.append([start, end])
    return merged`),
    ],
    dataStructures: ["dynamic-array", "heap"],
    problems: ["merge-intervals", "insert-interval", "meeting-rooms", "meeting-rooms-ii"],
  },
  {
    id: "sort-by-end",
    group: "intervals-greedy",
    name: "Sort by End (Greedy)",
    description: "Always keep the interval that finishes first: it leaves the most room for the rest.",
    whenToUse: ["Maximum non-overlapping set", "Minimum removals", "Minimum arrows or checkpoints"],
    tip: "Keeping the most? Sort by END.",
    tricks: ["Removals = total − kept.", "Arrows: shoot at the earliest end.", "Greedy is safe when an exchange argument holds."],
    watchOut: "Sorting by start or by length gives wrong answers for activity selection.",
    symptoms: [s("se-keep", "Remove the fewest intervals so none overlap", "non-overlapping", "remove minimum", "activity selection", "arrows", "erase")],
    templates: [
      t("se-keep", "Keep the most intervals", "Greedy by earliest finish.", "O(n log n)", "O(1)", `def erase_overlaps(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[1])      # FILL THIS IN: sort key
    kept_end = float("-inf")
    removed = 0
    for start, end in intervals:
        if start >= kept_end:               # FILL THIS IN: compatibility test
            kept_end = end
        else:
            removed += 1                    # FILL THIS IN: what to count
    return removed`),
    ],
    dataStructures: ["dynamic-array"],
    problems: ["non-overlapping-intervals", "jump-game", "maximum-subarray", "gas-station"],
  },
];

export const PATTERNS: Pattern[] = RAW_PATTERNS.map((p) => ({ ...p, visualId: PATTERN_VISUAL[p.id] }));

export const PATTERN_BY_ID = Object.fromEntries(PATTERNS.map((p) => [p.id, p])) as Record<PatternId, Pattern>;

/** Visual comparison shown in the Graphs & Grids deep dive. */
export const GRAPH_DEEP_DIVE = {
  directions: `DIRS_4 = [(0, 1), (0, -1), (1, 0), (-1, 0)]
DIRS_8 = DIRS_4 + [(1, 1), (1, -1), (-1, 1), (-1, -1)]

def neighbors(r: int, c: int, rows: int, cols: int, dirs=DIRS_4):
    for dr, dc in dirs:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:   # bounds check BEFORE indexing
            yield nr, nc`,
  gridPicture: `4 directions        8 directions
     ↑               ↖  ↑  ↗
   ← X →             ←  X  →
     ↓               ↙  ↓  ↘`,
  comparisons: [
    {
      title: "Marking visited",
      columns: ["In place", "Separate set"],
      rows: [
        ["Extra memory", "None", "O(R · C)"],
        ["Keeps input intact", "No", "Yes"],
        ["Use when", "Mutation is allowed", "You must reuse the grid"],
      ],
    },
    {
      title: "Island DFS vs shortest-path BFS",
      columns: ["DFS flood fill", "BFS"],
      rows: [
        ["Structure", "Call stack", "deque"],
        ["Answers", "Count / size of regions", "Fewest steps"],
        ["Risk", "Recursion depth", "Forgetting to mark on push"],
      ],
    },
    {
      title: "Adjacency list vs matrix",
      columns: ["List", "Matrix"],
      rows: [
        ["Memory", "O(V+E)", "O(V²)"],
        ["Is (u, v) an edge?", "O(deg u)", "O(1)"],
        ["Loop over neighbours", "O(deg u)", "O(V)"],
        ["Best for", "Sparse graphs", "Dense graphs, small V"],
      ],
    },
  ],
  matrixPicture: `edges = [[0,1], [0,2], [2,3]]   (undirected)

Adjacency list          Adjacency matrix
0: [1, 2]                  0 1 2 3
1: [0]                  0 [0 1 1 0]
2: [0, 3]               1 [1 0 0 0]
3: [2]                  2 [1 0 0 1]
                        3 [0 0 1 0]`,
};
