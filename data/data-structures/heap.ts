import type { DataStructure } from "../types";

export const heap: DataStructure = {
  slug: "heap",
  name: "Heap / Priority Queue",
  tagline: "Always know the smallest (or largest) item in O(1) while inserting and removing in O(log n).",
  mentalModel: {
    analogy:
      "An emergency room triage desk. Patients arrive in any order, but whoever is most urgent is always seen next. The room doesn't keep everyone perfectly sorted — it just guarantees the most urgent patient is at the front.",
    underTheHood:
      "A binary heap is a *complete binary tree stored in a flat array*. For index `i`: parent = `(i - 1) // 2`, children = `2i + 1` and `2i + 2`. The heap property (min-heap): every parent ≤ its children, so the root `a[0]` is the minimum. **Push** appends at the end and *sifts up* while smaller than its parent. **Pop** swaps the root with the last item, removes it, then *sifts down* the new root by swapping with the smaller child. Both walk one root-to-leaf path: O(log n). Building a heap from n items with `heapify` is O(n), not O(n log n).",
    diagram: `array:  [1, 3, 2, 7, 4, 5]

            1            index:   0
          /   \\
         3     2                  1   2
        / \\   /
       7   4 5                    3 4 5

 parent(i) = (i-1)//2    left(i) = 2i+1    right(i) = 2i+2`,
  },
  implementation: [
    {
      title: "MinHeap from scratch",
      code: `class MinHeap:
    def __init__(self):
        self.a: list[int] = []

    def push(self, x: int) -> None:                      # O(log n)
        self.a.append(x)
        self._sift_up(len(self.a) - 1)

    def pop(self) -> int:                                # O(log n)
        if not self.a:
            raise IndexError("pop from empty heap")
        top = self.a[0]
        last = self.a.pop()                              # remove the last leaf
        if self.a:                                       # heap not empty -> move last leaf to the root
            self.a[0] = last
            self._sift_down(0)
        return top

    def peek(self) -> int:                               # O(1)
        return self.a[0]

    def _sift_up(self, i: int) -> None:
        while i > 0:
            parent = (i - 1) // 2
            if self.a[i] >= self.a[parent]:              # heap property holds
                break
            self.a[i], self.a[parent] = self.a[parent], self.a[i]
            i = parent

    def _sift_down(self, i: int) -> None:
        n = len(self.a)
        while True:
            smallest, l, r = i, 2 * i + 1, 2 * i + 2
            if l < n and self.a[l] < self.a[smallest]:
                smallest = l
            if r < n and self.a[r] < self.a[smallest]:
                smallest = r
            if smallest == i:                            # both children are >= a[i]
                break
            self.a[i], self.a[smallest] = self.a[smallest], self.a[i]
            i = smallest

    def __len__(self) -> int:
        return len(self.a)`,
    },
  ],
  stdlib: [
    {
      title: "heapq — a min-heap over a plain list",
      code: `import heapq

h = [5, 1, 4]
heapq.heapify(h)               # O(n), in place -> h[0] is the min
heapq.heappush(h, 2)           # O(log n)
smallest = heapq.heappop(h)    # O(log n) -> 1
h[0]                           # peek the min, O(1)

heapq.nsmallest(2, h)          # O(n log k)
heapq.nlargest(2, h)`,
    },
    {
      title: "Max-heap, tuples, and the 'size k' trick",
      description:
        "`heapq` only has a min-heap. Negate numbers for a max-heap. Tuples compare element by element, so `(priority, payload)` works.",
      code: `import heapq

# Max-heap: store negatives
max_h = []
for x in [3, 9, 4]:
    heapq.heappush(max_h, -x)
largest = -heapq.heappop(max_h)          # 9

# Tuples as (priority, item): lowest priority number pops first
tasks = []
heapq.heappush(tasks, (2, "write code"))
heapq.heappush(tasks, (1, "read problem"))
heapq.heappop(tasks)                     # (1, 'read problem')

# K-th largest in O(n log k): keep a MIN-heap of size k
def kth_largest(nums: list[int], k: int) -> int:
    h: list[int] = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)             # evict the smallest of the top k+1
    return h[0]                          # smallest of the k largest = k-th largest`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(1)", note: "min/max only (peek); arbitrary access is O(n)" },
    { operation: "Search", average: "O(n)", worst: "O(n)", note: "a heap is NOT sorted" },
    { operation: "Insert", average: "O(log n)", worst: "O(log n)", note: "sift up" },
    { operation: "Delete", average: "O(log n)", worst: "O(log n)", note: "pop min; deleting an arbitrary item is O(n)" },
  ],
  complexityNote: "`heapify` builds a heap in O(n). Heap sort is O(n log n).",
  reachFor: [
    { keyword: "“k-th largest / smallest”", why: "heap of size k" },
    { keyword: "“top K frequent”, “k closest points”", why: "heap on the key you rank by" },
    { keyword: "“median of a data stream”", why: "max-heap + min-heap pair" },
    { keyword: "“merge k sorted lists/arrays”", why: "heap of the k current heads" },
    { keyword: "“schedule”, “always process the highest priority / cheapest next”", why: "priority queue" },
    { keyword: "“shortest path with weights (Dijkstra)”", why: "min-heap of (distance, node)" },
    { keyword: "“smash the two largest/smallest repeatedly”", why: "repeated pop + push" },
  ],
  relatedProblems: ["kth-largest-element-in-a-stream", "last-stone-weight", "find-median-from-data-stream", "merge-k-sorted-lists"],
};
