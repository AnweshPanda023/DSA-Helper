import type { DataStructure } from "../types";

export const queueDeque: DataStructure = {
  slug: "queue-deque",
  name: "Queue & Deque",
  tagline: "First in, first out — fairness, level-by-level exploration, and sliding-window bookkeeping.",
  mentalModel: {
    analogy:
      "A line at a coffee shop: people join at the back and are served from the front. A **deque** (double-ended queue) is a line where people may join or leave from *either* end — like a card deck where you can deal from the top or bottom.",
    underTheHood:
      "A naive Python `list` is a poor queue: `pop(0)` shifts every remaining element left, costing O(n). A real queue needs O(1) at both ends. `collections.deque` is implemented as a doubly-linked list of fixed-size blocks, so `append`/`popleft` are O(1) without shifting. The classic from-scratch alternative is a **ring buffer**: a fixed array plus `head` and `size`; indexes wrap around with modulo, so no elements move.",
    diagram: `Ring buffer (capacity 5)           deque (blocks of ~64 slots)

 index:  0   1   2   3   4          <-> [block] <-> [block] <-> [block] <->
        [ ] [B] [C] [D] [ ]          popleft            append
             ^head      ^tail
 enqueue E -> writes index (head+size) % 5`,
  },
  implementation: [
    {
      title: "Queue as a fixed-capacity ring buffer",
      description: "All operations are O(1) because indices wrap with `%` instead of shifting elements.",
      code: `class RingQueue:
    def __init__(self, capacity: int = 8):
        self._buf = [None] * capacity
        self._head = 0                         # index of the front element
        self._size = 0

    def enqueue(self, x) -> None:
        if self._size == len(self._buf):
            self._grow()
        tail = (self._head + self._size) % len(self._buf)   # wrap around the array
        self._buf[tail] = x
        self._size += 1

    def dequeue(self):
        if self._size == 0:
            raise IndexError("dequeue from empty queue")
        x = self._buf[self._head]
        self._buf[self._head] = None           # let GC reclaim the object
        self._head = (self._head + 1) % len(self._buf)
        self._size -= 1
        return x

    def peek(self):
        if self._size == 0:
            raise IndexError("peek from empty queue")
        return self._buf[self._head]

    def _grow(self) -> None:
        old, n = self._buf, len(self._buf)
        self._buf = [old[(self._head + i) % n] for i in range(self._size)]
        self._buf += [None] * (n)              # unroll the ring into a bigger array
        self._head = 0

    def __len__(self) -> int:
        return self._size`,
    },
    {
      title: "Monotonic deque: sliding window maximum",
      description:
        "The deque holds *indices* whose values are in decreasing order, so the front is always the current window's max. Elements that can never be a maximum are discarded from the back.",
      code: `from collections import deque

def sliding_window_max(nums: list[int], k: int) -> list[int]:
    dq: deque[int] = deque()                # indices; nums[dq[0]] is the max of the window
    out: list[int] = []

    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:      # smaller older values can never beat x -> drop
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:                   # front index slid out of the window
            dq.popleft()
        if i >= k - 1:                       # first full window is complete
            out.append(nums[dq[0]])
    return out`,
    },
  ],
  stdlib: [
    {
      title: "collections.deque (use this)",
      code: `from collections import deque

q = deque()
q.append("a")          # enqueue at the right  - O(1)
q.append("b")
q.popleft()            # dequeue from the left - O(1) -> "a"
q.appendleft("z")      # deques work from both ends
q.pop()                # pop from the right

# BFS skeleton
queue = deque([start])
while queue:
    node = queue.popleft()
    ...                # push neighbours with queue.append(...)`,
    },
    {
      title: "queue.Queue (thread-safe, blocking) — rarely needed in interviews",
      code: `from queue import Queue
q = Queue()
q.put(1); q.get()      # blocks when empty; designed for producer/consumer threads`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "deque indexing in the middle is O(n); ends are O(1)" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(1)", note: "enqueue / appendleft" },
    { operation: "Delete", average: "O(1)", worst: "O(1)", note: "dequeue / popleft (list.pop(0) would be O(n)!)" },
  ],
  reachFor: [
    { keyword: "“level order”, “layer by layer”, “shortest path in an unweighted graph/grid”", why: "BFS uses a queue" },
    { keyword: "“process in the order they arrive”, “first come first served”", why: "FIFO" },
    { keyword: "“multi-source spread”, “rotting oranges”, “minutes until …”", why: "seed the queue with all sources" },
    { keyword: "“sliding window maximum/minimum”", why: "monotonic deque" },
    { keyword: "“add/remove from both ends”", why: "deque" },
    { keyword: "“topological sort (Kahn's)”", why: "queue of zero in-degree nodes" },
  ],
  relatedProblems: ["number-of-islands", "rotting-oranges", "sliding-window-maximum", "binary-tree-level-order-traversal"],
};
