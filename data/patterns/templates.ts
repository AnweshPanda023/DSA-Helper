import type { PatternTemplate } from "../types";

export const TEMPLATES: PatternTemplate[] = [
  {
    id: "binary-search",
    name: "Binary Search",
    summary:
      "Halve the search space using a monotonic predicate. The same loop covers exact search, boundaries and 'search on the answer'.",
    whenToUse: [
      "Sorted array / rotated sorted array",
      "'Minimum X such that condition holds' (search on answer space)",
      "O(log n) requirement stated",
    ],
    code: `# 1) Classic exact search  — returns index or -1
def binary_search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2          # avoids overflow in other languages; habit worth keeping
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1                   # target must be to the right
        else:
            hi = mid - 1                   # target must be to the left
    return -1

# 2) Boundary search — first index where predicate(i) is True
#    (works for lower_bound, "first bad version", "min eating speed", ...)
def first_true(lo: int, hi: int, predicate) -> int:
    # invariant: answer lies in [lo, hi]; predicate is False...False True...True
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if predicate(mid):
            hi = mid                       # mid could be the answer -> keep it
        else:
            lo = mid + 1                   # mid is too small -> discard it
    return lo                              # lo == hi == first True (verify it exists if needed)

# Example: Koko eating bananas — smallest speed k so that hours(k) <= h
def min_eating_speed(piles: list[int], h: int) -> int:
    hours = lambda k: sum((p + k - 1) // k for p in piles)   # ceil(p / k)
    return first_true(1, max(piles), lambda k: hours(k) <= h)`,
    customize: [
      "Define the search range [lo, hi] (indices or answer values).",
      "Write the predicate / comparison that decides which half to discard.",
      "Choose `lo <= hi` (exact) vs `lo < hi` (boundary) and keep the invariant consistent.",
    ],
    time: "O(log n · cost of predicate)",
    space: "O(1)",
  },
  {
    id: "bfs",
    name: "BFS (graph, grid & level order)",
    summary:
      "Explore in expanding rings using a queue. First time you reach a node is the shortest path in an unweighted graph.",
    whenToUse: [
      "Shortest path / fewest steps in an unweighted graph or grid",
      "Level-by-level tree traversal",
      "Multi-source spreading (rotting oranges, walls and gates)",
    ],
    code: `from collections import deque

# Shortest distance on a grid (0 = open, 1 = wall)
def shortest_path(grid: list[list[int]], start: tuple[int, int], goal: tuple[int, int]) -> int:
    rows, cols = len(grid), len(grid[0])
    queue = deque([(start[0], start[1], 0)])     # (row, col, distance)
    seen = {start}                               # mark on ENQUEUE, not on pop

    while queue:
        r, c, dist = queue.popleft()
        if (r, c) == goal:
            return dist
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc, dist + 1))
    return -1

# Level-order template: process one whole level per outer iteration
def level_order(root):
    out, queue = [], deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):              # snapshot size BEFORE enqueuing children
            node = queue.popleft()
            level.append(node.val)
            if node.left:  queue.append(node.left)
            if node.right: queue.append(node.right)
        out.append(level)
    return out

# Multi-source BFS: push ALL sources first, then run the same loop.`,
    customize: [
      "What counts as a neighbour (4 vs 8 directions, graph adjacency, word edits).",
      "What the visited key is (cell, node, (node, state)).",
      "Whether you need per-level processing (snapshot `len(queue)`).",
    ],
    time: "O(V + E)  (grid: O(R·C))",
    space: "O(V)",
  },
  {
    id: "dfs",
    name: "DFS (graph, grid & tree)",
    summary:
      "Go as deep as possible, then backtrack. Perfect for connectivity, cycle detection, path problems and tree recursion.",
    whenToUse: [
      "Count/measure connected components or islands",
      "Tree problems: depth, paths, validation",
      "Exploring all paths or detecting cycles",
    ],
    code: `# Graph DFS (recursive)
def dfs_graph(adj: dict[int, list[int]], start: int) -> set[int]:
    seen: set[int] = set()
    def visit(u: int) -> None:
        seen.add(u)
        for v in adj[u]:
            if v not in seen:
                visit(v)
    visit(start)
    return seen

# Grid DFS (flood fill)
def flood(grid, r, c):
    if r < 0 or r >= len(grid) or c < 0 or c >= len(grid[0]) or grid[r][c] != "1":
        return                                   # bounds FIRST, then cell test
    grid[r][c] = "0"                             # mark visited by sinking
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        flood(grid, r + dr, c + dc)

# Tree DFS: solve children, then combine (post-order)
def height(node) -> int:
    if node is None:
        return 0                                 # base case
    return 1 + max(height(node.left), height(node.right))

# Iterative DFS (avoids Python's ~1000 recursion limit)
def dfs_iterative(adj, start):
    seen, stack = {start}, [start]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return seen`,
    customize: [
      "Base cases (None, out of bounds, already visited).",
      "What each call returns (nothing, a height, a boolean, a count).",
      "Whether to pass extra state down (bounds, path, parent) or return it up.",
    ],
    time: "O(V + E)",
    space: "O(V) (recursion depth / stack)",
  },
  {
    id: "sliding-window",
    name: "Sliding Window",
    summary:
      "Maintain a window [left, right] plus an invariant. Grow `right` to explore; shrink `left` to restore validity.",
    whenToUse: [
      "Longest/shortest contiguous subarray or substring with a property",
      "Fixed-size window statistics (max sum of k elements)",
      "'At most K distinct', 'sum ≥ target', 'no repeats'",
    ],
    code: `# Variable window — LONGEST valid window
def longest_valid(s: str) -> int:
    counts: dict[str, int] = {}
    left = best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1          # 1) add right element
        while not valid(counts):                    # 2) shrink while the invariant is broken
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)          # 3) window is valid -> update answer
    return best

# Variable window — SHORTEST valid window (answer updated while shrinking)
def shortest_valid(nums: list[int], target: int) -> int:
    left = total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x
        while total >= target:                      # valid -> try to make it smaller
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best

# Fixed-size window of length k
def max_sum_k(nums: list[int], k: int) -> int:
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]             # add the new element, drop the old one
        best = max(best, window)
    return best`,
    customize: [
      "The window state (count map, running sum, set).",
      "The validity condition (the invariant).",
      "Whether you maximise (update after shrinking) or minimise (update while shrinking).",
    ],
    time: "O(n)",
    space: "O(k) / O(alphabet)",
  },
  {
    id: "two-pointers",
    name: "Two Pointers (converging)",
    summary:
      "Start at both ends of a sorted/symmetric structure. Each comparison lets you discard one end permanently.",
    whenToUse: [
      "Sorted array + pair/triplet that hits a target",
      "Palindromes, reversing, partitioning in place",
      "Container / trapped-water style problems",
    ],
    code: `def pair_with_sum(nums: list[int], target: int) -> list[int]:
    """nums is sorted ascending. Returns 0-indexed positions."""
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return [l, r]
        if s < target:
            l += 1               # sum too small -> only a bigger left value can help
        else:
            r -= 1               # sum too big   -> only a smaller right value can help
    return []

# 3Sum: fix one element, then run pair_with_sum on the suffix (skip duplicates!)
def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    out = []
    for i, a in enumerate(nums):
        if i > 0 and a == nums[i - 1]:
            continue                                  # skip duplicate anchors
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = a + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                out.append([a, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1                            # skip duplicate left values
    return out`,
    customize: [
      "The comparison that decides which pointer moves.",
      "Whether input must be sorted first (and whether that breaks index requirements).",
      "Duplicate handling after a match.",
    ],
    time: "O(n) (O(n²) for 3Sum)",
    space: "O(1)",
  },
  {
    id: "fast-slow",
    name: "Fast & Slow Pointers",
    summary:
      "Two pointers on the same list moving at different speeds. They meet iff there is a cycle; when fast finishes, slow is at the middle.",
    whenToUse: [
      "Linked-list cycle detection / cycle start",
      "Find the middle node",
      "Find a duplicate in an array treated as a function graph",
    ],
    code: `def has_cycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:        # guard both: fast jumps two steps
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head              # distance(head -> start) == distance(meeting -> start)
            while slow is not fast:
                slow, fast = slow.next, fast.next
            return slow
    return None

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow

# k-th from the end: advance 'fast' k steps first, then move both until fast ends.`,
    customize: [
      "Speeds of the two pointers (1 and 2 is standard).",
      "What to return when they meet / when fast ends.",
    ],
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "backtracking",
    name: "Backtracking",
    summary:
      "Choose → explore → un-choose. Build candidates incrementally and abandon any branch as soon as it can't succeed.",
    whenToUse: [
      "Generate all subsets / permutations / combinations",
      "Constraint puzzles (N-Queens, Sudoku, word search)",
      "'Return all valid …' where count may be exponential",
    ],
    code: `# Subsets (include / exclude each element)
def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        res.append(path[:])                  # COPY the path; appending 'path' itself aliases it
        for i in range(start, len(nums)):
            path.append(nums[i])             # choose
            backtrack(i + 1)                 # explore (i + 1: each element used at most once)
            path.pop()                       # un-choose

    backtrack(0)
    return res

# Permutations (track which elements are used)
def permutations(nums: list[int]) -> list[list[int]]:
    res, path, used = [], [], [False] * len(nums)
    def backtrack() -> None:
        if len(path) == len(nums):
            res.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True; path.append(nums[i])
            backtrack()
            path.pop(); used[i] = False
    backtrack()
    return res

# Combination sum with pruning (reuse allowed -> recurse with i, not i + 1)
def combination_sum(cands: list[int], target: int) -> list[list[int]]:
    cands.sort()                              # sorting lets us break early
    res, path = [], []
    def backtrack(start: int, remaining: int) -> None:
        if remaining == 0:
            res.append(path[:]); return
        for i in range(start, len(cands)):
            if cands[i] > remaining:
                break                         # PRUNE: all later candidates are larger
            path.append(cands[i])
            backtrack(i, remaining - cands[i])
            path.pop()
    backtrack(0, target)
    return res

# Duplicates in input? sort first and skip: if i > start and nums[i] == nums[i-1]: continue`,
    customize: [
      "What a 'choice' is and what state records it (path, used[], remaining).",
      "The goal check (when to record a result).",
      "Pruning conditions and duplicate skipping.",
    ],
    time: "O(2ⁿ) subsets · O(n!) permutations",
    space: "O(n) recursion + output",
  },
  {
    id: "monotonic-stack",
    name: "Monotonic Stack",
    summary:
      "Keep a stack ordered by value; when a new element breaks the order, pop — each pop settles that element's 'next greater/smaller'.",
    whenToUse: [
      "Next greater / smaller element",
      "Daily temperatures, stock span",
      "Largest rectangle in a histogram",
    ],
    code: `# Next greater element index for every position (-1 if none)
def next_greater(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    stack: list[int] = []                    # indices with a still-unknown answer (values decreasing)
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x: # x resolves everything smaller than it
            ans[stack.pop()] = i
        stack.append(i)
    return ans

# Largest rectangle in histogram (increasing stack)
def largest_rectangle(heights: list[int]) -> int:
    best = 0
    stack: list[tuple[int, int]] = []        # (start_index, height), heights increasing
    for i, h in enumerate(heights + [0]):    # sentinel 0 flushes the stack at the end
        start = i
        while stack and stack[-1][1] > h:
            idx, height = stack.pop()
            best = max(best, height * (i - idx))
            start = idx                      # the shorter bar can extend LEFT to where the popped one began
        stack.append((start, h))
    return best`,
    customize: [
      "Stack order: decreasing (next greater) or increasing (next smaller).",
      "Whether the comparison is strict (<) or non-strict (<=) — matters for duplicates.",
      "What to store: indices, values, or (index, value) pairs.",
    ],
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "heap-top-k",
    name: "Heap / Top-K",
    summary:
      "Keep only the k best candidates in a heap of size k. The root is the weakest of the best — evict it when something better arrives.",
    whenToUse: [
      "K-th largest/smallest, top K frequent, k closest",
      "Merge k sorted streams",
      "Repeatedly extract the current best",
    ],
    code: `import heapq
from collections import Counter

# K-th largest: MIN-heap of size k (its root is the k-th largest)
def kth_largest(nums: list[int], k: int) -> int:
    heap: list[int] = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)              # drop the smallest of the top k+1
    return heap[0]

# Top K frequent: heap on counts
def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    return [x for x, _ in heapq.nlargest(k, counts.items(), key=lambda kv: kv[1])]

# Max-heap trick: push negatives
def last_stone_weight(stones: list[int]) -> int:
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        a, b = -heapq.heappop(heap), -heapq.heappop(heap)
        if a != b:
            heapq.heappush(heap, -(a - b))
    return -heap[0] if heap else 0`,
    customize: [
      "Min-heap vs max-heap (negate for max).",
      "The sort key — store tuples like (key, payload).",
      "Heap size policy (cap at k vs unbounded).",
    ],
    time: "O(n log k)",
    space: "O(k)",
  },
  {
    id: "union-find",
    name: "Union-Find (DSU)",
    summary:
      "Group items into disjoint sets with near-O(1) `find` and `union`. A union of already-connected nodes means a cycle.",
    whenToUse: [
      "Connected components with edges added incrementally",
      "Cycle detection in undirected graphs / valid tree",
      "Kruskal's MST",
    ],
    code: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # path halving
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                     # same group already -> edge forms a cycle
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True`,
    customize: [
      "Node numbering (map strings/coordinates to ints).",
      "What you do with the boolean from union (detect cycle, count components).",
    ],
    time: "O(α(n)) per operation",
    space: "O(n)",
  },
  {
    id: "dp",
    name: "Dynamic Programming (1-D & 2-D)",
    summary:
      "Define the state precisely, write the recurrence from smaller states, set base cases, then fill bottom-up (or memoise top-down).",
    whenToUse: [
      "'Minimum / maximum / number of ways' with overlapping choices",
      "Brute-force recursion recomputes the same arguments",
      "Two strings or a grid → 2-D state",
    ],
    code: `from functools import lru_cache

# 1-D bottom-up:  dp[i] = best answer for the first i items / amount i
def climb(n: int) -> int:
    if n <= 2:
        return n
    a, b = 1, 2                              # only the last two states matter -> O(1) space
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b

# 1-D with choices (coin change): dp[a] = min over choices of dp[a - choice] + 1
def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1

# 2-D (two strings): LCS — dp[i][j] = answer for s[:i], t[:j]
def lcs(s: str, t: str) -> int:
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]   # +1 row/col = the empty-prefix base case
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1      # characters match -> extend the diagonal
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # skip one char from either string
    return dp[m][n]

# Top-down (memoisation): write the brute force, then cache it
def count_paths(r: int, c: int) -> int:
    @lru_cache(maxsize=None)
    def go(i: int, j: int) -> int:
        if i == 0 or j == 0:
            return 1
        return go(i - 1, j) + go(i, j - 1)
    return go(r - 1, c - 1)`,
    customize: [
      "State definition: 'dp[i] means exactly …' (write it in a comment!).",
      "Recurrence and base cases.",
      "Iteration order (dependencies must be computed first) and space optimisation.",
    ],
    time: "O(#states × transitions)",
    space: "O(#states) (often reducible)",
  },
  {
    id: "intervals",
    name: "Intervals (sort & sweep)",
    summary:
      "Sort by start, then walk once keeping the current block (or a heap of end times for concurrency questions).",
    whenToUse: [
      "Merge / insert / remove overlapping intervals",
      "Meeting rooms, scheduling, calendar conflicts",
      "Minimum arrows / minimum removals",
    ],
    code: `import heapq

def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda iv: iv[0])
    out: list[list[int]] = []
    for s, e in intervals:
        if out and s <= out[-1][1]:
            out[-1][1] = max(out[-1][1], e)       # overlap -> extend (max handles containment)
        else:
            out.append([s, e])
    return out

# Max concurrent intervals (meeting rooms II) with a min-heap of end times
def min_rooms(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[0])
    ends: list[int] = []
    for s, e in intervals:
        if ends and ends[0] <= s:
            heapq.heapreplace(ends, e)            # reuse the room that frees up first
        else:
            heapq.heappush(ends, e)               # need a new room
    return len(ends)

# Min removals so none overlap: sort by END, keep the earliest-ending interval
def erase_overlap(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[1])
    removed, last_end = 0, float("-inf")
    for s, e in intervals:
        if s >= last_end:
            last_end = e
        else:
            removed += 1
    return removed`,
    customize: [
      "Sort key: start (merging) vs end (greedy selection).",
      "Whether touching intervals (end == start) overlap: `<` vs `<=`.",
    ],
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "prefix-sum",
    name: "Prefix Sum + Hash Map",
    summary:
      "prefix[j] − prefix[i] is the sum of nums[i:j]. Store prefix sums you've seen to answer 'subarray with sum K' in one pass.",
    whenToUse: [
      "Many range-sum queries",
      "Count/find subarrays with sum = K (negatives allowed)",
      "Product of array except self (prefix × suffix)",
    ],
    code: `from collections import defaultdict

# Number of subarrays that sum to k (works with negative numbers, unlike sliding window)
def subarray_sum(nums: list[int], k: int) -> int:
    seen = defaultdict(int)
    seen[0] = 1                              # the empty prefix: lets subarrays starting at index 0 count
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen[prefix - k]            # earlier prefix = prefix - k  => the slice in between sums to k
        seen[prefix] += 1                    # record AFTER querying so we never use the empty slice
    return count

# Reusable range-sum array
def build_prefix(nums: list[int]) -> list[int]:
    pre = [0]
    for x in nums:
        pre.append(pre[-1] + x)
    return pre                               # sum(nums[i:j]) == pre[j] - pre[i]`,
    customize: [
      "What the 'prefix' accumulates (sum, xor, count of a property, product).",
      "What you look up (prefix − k, same remainder mod k, …).",
    ],
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "topological-sort",
    name: "Topological Sort (Kahn)",
    summary:
      "Repeatedly process nodes with zero remaining prerequisites. If you can't process every node, there's a cycle.",
    whenToUse: [
      "Course schedule, build order, task dependencies",
      "Detect a cycle in a directed graph",
      "Alien dictionary (order characters)",
    ],
    code: `from collections import deque

def topo_sort(n: int, prereqs: list[tuple[int, int]]) -> list[int]:
    """prereqs: (course, must_take_first). Returns [] if impossible."""
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for course, pre in prereqs:
        adj[pre].append(course)
        indegree[course] += 1

    queue = deque(i for i in range(n) if indegree[i] == 0)   # nothing blocks these
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                queue.append(v)
    return order if len(order) == n else []                  # missing nodes => cycle`,
    customize: [
      "Edge direction: prerequisite → dependent.",
      "Build the graph from the input (strings, pairs of adjacent words, …).",
    ],
    time: "O(V + E)",
    space: "O(V + E)",
  },
  {
    id: "dijkstra",
    name: "Dijkstra (weighted shortest path)",
    summary:
      "BFS with a min-heap keyed by distance. Always expand the closest unfinished node; works for non-negative weights.",
    whenToUse: [
      "Shortest path with edge weights (≥ 0)",
      "Network delay time, cheapest path, minimum effort path",
    ],
    code: `import heapq

def dijkstra(n: int, edges: list[tuple[int, int, int]], src: int) -> list[float]:
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))

    dist = [float("inf")] * n
    dist[src] = 0
    heap = [(0, src)]                         # (distance so far, node)
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                          # stale entry: a shorter route was already found
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return dist`,
    customize: [
      "What 'distance' means (sum, max edge on the path, cost with stops).",
      "How the graph/state is encoded (add stops to the state for 'at most K stops').",
    ],
    time: "O((V + E) log V)",
    space: "O(V + E)",
  },
];

export const TEMPLATE_BY_ID = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
