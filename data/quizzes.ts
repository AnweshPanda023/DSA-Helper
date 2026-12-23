import type { PatternGroupId, QuizMode, QuizQuestion } from "@/types/dsa";

export const QUIZ_MODE_META: Record<QuizMode, { name: string; blurb: string }> = {
  pattern: { name: "Spot the Pattern", blurb: "Read a scenario, name the technique." },
  structure: { name: "Pick the Data Structure", blurb: "Match an operation need to the right structure." },
  optimize: { name: "Brute Force → Optimal", blurb: "Find the shift that removes the bottleneck." },
  pitfall: { name: "Pitfall & Template Drill", blurb: "Catch the classic bugs." },
};

type Opt = [text: string, why: string];

/** The FIRST option is always the correct one; the UI shuffles them. */
function q(
  id: string,
  mode: QuizMode,
  category: PatternGroupId,
  prompt: string,
  options: [Opt, Opt, Opt, Opt],
  takeaway: string,
  code?: string,
): QuizQuestion {
  return {
    id,
    mode,
    category,
    prompt,
    options: options.map(([text, why]) => ({ text, why })) as QuizQuestion["options"],
    takeaway,
    ...(code ? { code } : {}),
  };
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  /* ------------------------------- Spot the pattern ------------------------------ */
  q("p1", "pattern", "graphs", "Find the shortest path from the top-left to the bottom-right of a 2D binary matrix. You may move to any open neighbouring cell.", [
    ["2D grid BFS", "BFS expands by distance, so the first arrival at the goal is the shortest."],
    ["2D grid DFS", "DFS finds a path, not necessarily the shortest, without exploring all of them."],
    ["Binary search", "Nothing is sorted or monotonic here."],
    ["Union-Find", "It says whether cells connect, not how many steps apart they are."],
  ], "Unweighted shortest path → BFS."),
  q("p2", "pattern", "sliding-window", "Given a string, find the length of the longest substring with at most two distinct characters.", [
    ["Variable sliding window", "Expand right, shrink while there are more than two distinct characters."],
    ["Fixed sliding window", "The length is what you're solving for, so it isn't fixed."],
    ["Two heaps", "Heaps track order statistics, not contiguous ranges."],
    ["Backtracking", "Enumerating substrings is O(n²) or worse and unnecessary."],
  ], "Longest contiguous + constraint → variable window."),
  q("p3", "pattern", "binary-search", "Packages must ship in order within D days. Find the smallest ship capacity that makes this possible.", [
    ["Binary search on the answer", "Larger capacity never hurts, so feasibility flips exactly once."],
    ["1D DP", "Possible in theory, but far slower than testing guesses."],
    ["Sliding window", "There is no single best window; you partition the whole array."],
    ["Top-K heap", "Capacity isn't a k-th element of the weights."],
  ], "“Smallest value that works” → binary search the answer."),
  q("p4", "pattern", "graphs", "You are given n courses and prerequisite pairs. Decide whether all courses can be finished.", [
    ["Topological sort", "Finishing everything means the dependency graph has no cycle."],
    ["Union-Find", "It ignores edge direction, so it can't detect directed cycles."],
    ["BFS shortest path", "Distance is irrelevant; ordering is what matters."],
    ["Sort by start time", "Courses have no start or end times."],
  ], "Prerequisites → topological sort."),
  q("p5", "pattern", "graphs", "Edges are added to a graph one at a time. Return the first edge that creates a cycle in this undirected graph.", [
    ["Union-Find", "An edge whose ends already share a root closes a cycle."],
    ["Topological sort", "Topological order is defined for directed graphs."],
    ["Binary search", "You could, but each probe rebuilds the graph."],
    ["Monotonic stack", "Stacks don't track connectivity."],
  ], "Incremental connectivity → Union-Find."),
  q("p6", "pattern", "backtracking", "Return every possible subset of a list of distinct integers. The list has at most 10 items.", [
    ["Backtracking", "You must output all 2ⁿ subsets, so walk the decision tree."],
    ["1D DP", "DP compresses counts or optima; here every item must be listed."],
    ["Sliding window", "Subsets need not be contiguous."],
    ["Two pointers", "Two indexes can only describe pairs or ranges."],
  ], "“Return all …” with tiny n → backtracking."),
  q("p7", "pattern", "dp", "A robber can't rob two adjacent houses. Maximise the total money taken.", [
    ["1D DP", "Each house is take-or-skip based on the two previous states."],
    ["Greedy by largest value", "Taking the biggest house can block two that sum to more."],
    ["Sliding window", "The chosen houses aren't contiguous."],
    ["Backtracking", "Correct but exponential."],
  ], "Choices with adjacency constraints → DP."),
  q("p8", "pattern", "intervals-greedy", "Given meeting intervals, find the minimum number to remove so that none overlap.", [
    ["Sort by end + greedy", "Keeping the earliest finisher leaves the most room."],
    ["Sort by start + merge", "Merging combines intervals; it doesn't choose which to drop."],
    ["Two heaps", "No median or balance is involved."],
    ["Binary search", "There is nothing monotonic to search."],
  ], "Keep the most intervals → sort by end."),
  q("p9", "pattern", "heaps", "Numbers arrive one at a time. After each, report the median of everything seen.", [
    ["Two heaps", "The tops of the two halves give the median in O(1)."],
    ["Sort after every insert", "O(n log n) per number."],
    ["Single min-heap", "Only the minimum is cheap to read."],
    ["Prefix sum", "Sums give means, not medians."],
  ], "Running median → two heaps."),
  q("p10", "pattern", "two-pointers", "Given the head of a linked list, determine whether it loops back on itself using O(1) memory.", [
    ["Fast & slow pointers", "In a loop the fast pointer laps the slow one."],
    ["Hash set of nodes", "Works, but uses O(n) memory."],
    ["Recursion", "The call stack is O(n) and never ends on a cycle."],
    ["Binary search", "Linked lists have no random access."],
  ], "Cycle with O(1) space → tortoise and hare."),
  q("p11", "pattern", "trees-tries", "Given a dictionary of words, answer many queries asking whether any word starts with a given prefix.", [
    ["Trie", "A query costs only the prefix length."],
    ["Hash set of words", "It tests whole words, not prefixes."],
    ["Binary search on answer", "No numeric answer range exists."],
    ["Sliding window", "The query isn't about a contiguous range of one string."],
  ], "Many prefix queries → trie."),

  /* --------------------------- Pick the data structure --------------------------- */
  q("s1", "structure", "arrays-hashing", "Need O(1) lookup by key AND O(1) eviction of the least recently used item.", [
    ["Hash map + doubly linked list", "The map finds the node; the list moves or removes it in O(1)."],
    ["Hash map + array", "Removing from the middle of an array is O(n)."],
    ["Min-heap", "Updating recency needs O(log n) or worse."],
    ["Deque alone", "Finding a key inside a deque is O(n)."],
  ], "LRU = hash map + doubly linked list."),
  q("s2", "structure", "stack", "For every day, find how many days until a warmer temperature.", [
    ["Monotonic stack", "Waiting days are popped the moment a warmer one arrives."],
    ["Min-heap", "Works in O(n log n), but the stack is O(n)."],
    ["Hash map", "Temperatures need ordering, not exact matching."],
    ["Queue", "The most recent cold day is resolved first: that's LIFO."],
  ], "Next greater element → monotonic stack."),
  q("s3", "structure", "heaps", "Repeatedly take the smallest item while new items keep arriving.", [
    ["Min-heap", "Push and pop are O(log n)."],
    ["Sorted array", "Each insert shifts O(n) elements."],
    ["Stack", "Returns the newest, not the smallest."],
    ["Hash set", "No ordering at all."],
  ], "Dynamic minimum → heap."),
  q("s4", "structure", "graphs", "Process nodes in the exact order they were discovered.", [
    ["deque used as a queue", "`popleft` is O(1) first-in first-out."],
    ["list with pop(0)", "Correct order but every pop is O(n)."],
    ["Stack", "Last-in first-out gives DFS."],
    ["Heap", "Orders by priority, not arrival."],
  ], "BFS → deque."),
  q("s5", "structure", "graphs", "Merge accounts that share an email and ask which accounts belong together.", [
    ["Union-Find", "Sharing an email is a union; group by root at the end."],
    ["Trie", "Prefixes are irrelevant."],
    ["Max-heap", "No priority is involved."],
    ["Monotonic stack", "No ordering relation to maintain."],
  ], "Merge groups → Union-Find."),
  q("s6", "structure", "sliding-window", "Report the maximum of every window of size k as it slides.", [
    ["Monotonic deque", "Drop smaller values from the back and expired ones from the front: O(n)."],
    ["Recompute with max()", "O(n·k)."],
    ["Stack", "Expired items must leave from the other end."],
    ["Hash map counts", "Finding the max key is still O(k)."],
  ], "Window maximum → monotonic deque."),
  q("s7", "structure", "arrays-hashing", "Count subarrays that sum to k, with negative numbers allowed.", [
    ["Hash map of prefix sums", "Each earlier total equal to running − k marks a valid subarray."],
    ["Two pointers", "Negatives break the move-left/move-right logic."],
    ["Heap", "Order of totals doesn't matter."],
    ["Trie", "Numbers aren't being matched by prefix."],
  ], "Sum k with negatives → prefix sum + map."),
  q("s8", "structure", "graphs", "A graph has 100,000 nodes and 150,000 edges. You need to traverse it.", [
    ["Adjacency list", "Memory is proportional to nodes plus edges."],
    ["Adjacency matrix", "10 billion cells: far too much memory."],
    ["Scan the edge list each step", "O(E) per node visit."],
    ["Trie", "A trie stores strings, not general graphs."],
  ], "Sparse graph → adjacency list."),
  q("s9", "structure", "trees-tries", "Keep values ordered so search, insert and in-order listing are all efficient.", [
    ["Balanced binary search tree", "O(log n) search and insert; in-order gives sorted output."],
    ["Hash set", "No ordering."],
    ["Heap", "Only the root is ordered."],
    ["Unsorted array", "Search is O(n)."],
  ], "Ordered + dynamic → BST."),
  q("s10", "structure", "stack", "Support push, pop and getMin, all in O(1).", [
    ["Stack of (value, min so far) pairs", "Each level remembers the minimum beneath it."],
    ["Min-heap", "Can't pop in last-in order."],
    ["Sorted list", "Insert is O(n)."],
    ["One global min variable", "After popping the minimum you don't know the next one."],
  ], "Store history alongside each element."),

  /* -------------------------------- Optimal trick -------------------------------- */
  q("o1", "optimize", "arrays-hashing", "Two Sum with nested loops is O(n²). What removes the inner loop?", [
    ["Look up the complement in a hash map", "The partner is forced to be target − x, so it's a lookup."],
    ["Break early from the inner loop", "Worst case is still O(n²)."],
    ["Recursion with memo", "There are no overlapping subproblems."],
    ["Use a stack", "No last-in ordering helps."],
  ], "Known value → look it up, don't search."),
  q("o2", "optimize", "dp", "Naive recursive Fibonacci / Climbing Stairs is O(2ⁿ). What is the fix?", [
    ["Cache each state once", "Only n distinct states exist."],
    ["Sort the inputs", "There is nothing to sort."],
    ["Use two pointers on the call tree", "Pointers don't remove repeated calls."],
    ["Raise the recursion limit", "Changes depth limits, not time."],
  ], "Repeated calls → memoise."),
  q("o3", "optimize", "sliding-window", "Checking every substring for repeats is O(n³). What gets it to O(n)?", [
    ["A window that shrinks past the repeat", "Work from the previous window is reused."],
    ["Sort the string", "Sorting destroys contiguity."],
    ["Binary search over start indexes", "Still rechecks characters and is O(n log n) at best."],
    ["Generate substrings with backtracking", "Even more work."],
  ], "Overlapping ranges → slide, don't restart."),
  q("o4", "optimize", "two-pointers", "Finding a pair that hits a target in a SORTED array with nested loops is O(n²). Use O(1) extra space.", [
    ["Converging two pointers", "Each comparison eliminates one end for good."],
    ["Hash map", "O(n) time but O(n) space."],
    ["Binary search for every element", "O(n log n), not linear."],
    ["Prefix sum", "Contiguous sums aren't pairs."],
  ], "Sorted pair → two pointers."),
  q("o5", "optimize", "heaps", "Sorting all n items just to get the k largest costs O(n log n). Do better when k is small.", [
    ["Min-heap of size k", "O(n log k) and O(k) memory."],
    ["Max-heap of size k", "You'd evict the largest, which is backwards."],
    ["Binary search the unsorted array", "Binary search needs order."],
    ["Monotonic stack", "It answers next-greater, not top-k."],
  ], "Only need k → keep only k."),
  q("o6", "optimize", "arrays-hashing", "Answering many range sums by looping is O(n) per query.", [
    ["Precompute prefix sums", "Each query becomes one subtraction."],
    ["Cache only repeated queries", "New ranges still cost O(n)."],
    ["Use a sliding window", "Queries jump around arbitrarily."],
    ["Heapify the array", "A heap loses positions."],
  ], "Range sum = prefix[r+1] − prefix[l]."),
  q("o7", "optimize", "graphs", "To count islands you start a fresh search from every land cell and recount regions. What's the trick?", [
    ["Mark cells visited so each region is explored once", "Every cell is processed a constant number of times."],
    ["Use 8 directions", "That changes what an island is."],
    ["Binary search the rows", "Land isn't sorted."],
    ["Sort the cells", "Adjacency matters, not order."],
  ], "Visit once, mark forever."),
  q("o8", "optimize", "stack", "For each bar, scanning right for the next smaller bar is O(n²).", [
    ["Monotonic increasing stack", "A smaller bar resolves every taller bar waiting."],
    ["Precompute the global minimum", "The next smaller differs per position."],
    ["Two pointers from both ends", "Doesn't find the nearest smaller bar."],
    ["Hash map of heights", "No exact value is being looked up."],
  ], "Nearest smaller/greater → monotonic stack."),
  q("o9", "optimize", "binary-search", "Trying every eating speed from 1 upward is O(max · n).", [
    ["Binary search the speed", "Faster speeds always remain feasible."],
    ["Sort the piles and take the median", "The median isn't the minimum feasible speed."],
    ["DP over hours", "Much more state than needed."],
    ["Heap of piles", "Doesn't find the speed directly."],
  ], "Monotonic feasibility → halve the range."),
  q("o10", "optimize", "dp", "Coin Change: trying every combination is exponential, and greedy gives wrong answers for coins [1, 3, 4].", [
    ["DP over amounts", "dp[a] = 1 + min(dp[a − coin]) checks every choice once per amount."],
    ["Always take the largest coin", "For 6 it gives 4+1+1 instead of 3+3."],
    ["Binary search the coin count", "Feasibility of exactly k coins isn't monotonic."],
    ["Sliding window over coins", "Coins can repeat in any order."],
  ], "Greedy fails → DP over the remaining amount."),

  /* ------------------------------- Pitfall & drill ------------------------------- */
  q("t1", "pitfall", "binary-search", "In binary search with a closed range [lo, hi], why use `lo <= hi` rather than `lo < hi`?", [
    ["A single remaining element must still be checked", "With `<`, the loop exits while lo == hi is untested."],
    ["It runs in fewer steps", "It can run one step more."],
    ["It prevents integer overflow", "Python integers don't overflow."],
    ["It's only a style choice", "Changing it alone breaks correctness."],
  ], "[lo, hi] → `<=`. Half-open or boundary search → `<`."),
  q("t2", "pitfall", "heaps", "How do you get a max-heap with Python's heapq?", [
    ["Push negated values and negate on pop", "The smallest negative is the largest original."],
    ["heapq.heapify(x, reverse=True)", "heapify has no reverse argument."],
    ["Read heap[-1]", "The last slot isn't guaranteed to be the maximum."],
    ["heapq.MaxHeap()", "No such class exists."],
  ], "Negate in, negate out."),
  q("t3", "pitfall", "graphs", "When is an adjacency matrix better than an adjacency list?", [
    ["Dense graph, small V, frequent edge checks", "O(1) edge lookup, and O(V²) memory isn't wasted."],
    ["Sparse graph with huge V", "Most of the matrix would be zeros."],
    ["When iterating neighbours often", "A matrix scans all V per node."],
    ["When the graph is a tree", "Trees are as sparse as connected graphs get."],
  ], "Dense → matrix; sparse → list."),
  q("t4", "pitfall", "graphs", "What goes wrong with this grid BFS?", [
    ["Cells are marked too late, so they're queued many times", "Mark when appending."],
    ["popleft should be pop", "pop would turn it into DFS."],
    ["A set can't hold tuples", "Tuples are hashable."],
    ["BFS needs a heap", "Unweighted BFS needs only a queue."],
  ], "Mark visited on ENQUEUE.", `r, c = queue.popleft()
seen.add((r, c))
for nr, nc in neighbors(r, c):
    if (nr, nc) not in seen:
        queue.append((nr, nc))`),
  q("t5", "pitfall", "backtracking", "Why does this return a list of empty lists?", [
    ["It stores a reference to path instead of a copy", "Use result.append(path[:])."],
    ["The base case is unreachable", "It runs; the lists are just emptied later."],
    ["pop() removes the wrong element", "pop removes the last, which is correct."],
    ["range should start at 0", "That changes duplicates, not emptiness."],
  ], "Always append a copy.", `result.append(path)
path.append(x)
dfs(i + 1)
path.pop()`),
  q("t6", "pitfall", "dp", "What is wrong with `grid = [[0] * 3] * 3`?", [
    ["All three rows are the same list", "Writing grid[0][0] changes every row."],
    ["It creates only three cells", "It appears to create nine."],
    ["It raises TypeError", "It runs silently."],
    ["It's slower than a comprehension", "Speed isn't the problem."],
  ], "Use [[0] * n for _ in range(m)]."),
  q("t7", "pitfall", "two-pointers", "In fast/slow cycle detection, what guard is required?", [
    ["while fast and fast.next", "Both must exist before jumping two steps."],
    ["while slow", "fast reaches the end first and crashes."],
    ["while slow != fast", "They start equal, so the loop never runs."],
    ["while True", "An acyclic list raises AttributeError."],
  ], "Guard the pointer that moves fastest."),
  q("t8", "pitfall", "arrays-hashing", "In one-pass Two Sum, why check the map BEFORE inserting the current number?", [
    ["So an element can't pair with itself", "target = 6 with a single 3 would otherwise match itself."],
    ["To keep the map sorted", "Dicts aren't sorted by key."],
    ["To reduce memory", "Memory is the same."],
    ["Inserting first is a KeyError", "Inserting never raises that."],
  ], "Look back, then record."),
  q("t9", "pitfall", "sliding-window", "Why must the shrink step be a `while` loop instead of an `if`?", [
    ["One new element may require several removals", "Shrink until the window is valid again."],
    ["`if` is a syntax error there", "It's legal Python."],
    ["`while` makes it O(log n)", "It stays amortised O(n)."],
    ["To move the right pointer", "The for loop moves right."],
  ], "Repair completely before recording."),
  q("t10", "pitfall", "graphs", "For prerequisites [a, b] meaning “take b before a”, which is correct in Kahn's algorithm?", [
    ["Edge b → a and indegree[a] += 1", "a is blocked until b is done."],
    ["Edge a → b and indegree[b] += 1", "Reverses the order."],
    ["Edges in both directions", "Creates a cycle from every pair."],
    ["indegree[b] += 1 with edge b → a", "Indegree belongs to the node the edge points at."],
  ], "Indegree = number of unmet prerequisites."),
  q("t11", "pitfall", "dp", "In 0/1 knapsack with a 1D array, why loop capacity downward?", [
    ["So each item is counted only once", "dp[cap − x] still holds the previous item's row."],
    ["It's faster", "Same number of operations."],
    ["To avoid negative indexes", "The range bound does that."],
    ["So dp[0] is filled last", "dp[0] is a base case."],
  ], "Down = once. Up = unlimited."),
  q("t12", "pitfall", "stack", "What should a bracket validator return after the loop?", [
    ["not stack", "Leftover openers mean the string is invalid."],
    ["True", "\"(((\" would pass."],
    ["len(stack) % 2 == 0", "\"((\" is even but invalid."],
    ["stack[-1]", "Crashes on an empty stack."],
  ], "Valid means nothing left unmatched."),
];
