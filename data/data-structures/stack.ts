import type { DataStructure } from "../types";

export const stack: DataStructure = {
  slug: "stack",
  name: "Stack & Monotonic Stack",
  tagline: "Last in, first out — the natural shape of nesting, undo, and 'next greater element'.",
  mentalModel: {
    analogy:
      "A stack of plates in a cafeteria: you can only add or remove from the top. The plate you placed last is the first one you take. Nested brackets work the same way — the most recently opened bracket must be the first one closed.",
    underTheHood:
      "A Python `list` is a dynamic array: `append()` writes to the next free slot and `pop()` removes the last one, both O(1) amortised (occasionally the array reallocates to a bigger block). Because we only ever touch the end, no elements shift. The call stack that powers recursion is literally this structure.\n\nA **monotonic stack** keeps its contents sorted (always increasing or always decreasing). When a new element breaks the order, you pop elements off — and each popped element has just found its 'next greater/smaller' answer. Every element is pushed and popped at most once, so the whole pass is O(n).",
    diagram: `push 3, push 5, push 8, pop -> 8

top ->  [ 8 ]
        [ 5 ]
        [ 3 ]

Monotonic (decreasing) stack for temps [73, 74, 75, 71, 69, 72]
  74 arrives -> pops 73 (73 found its warmer day!)
  75 arrives -> pops 74
  71, 69 pushed (still decreasing); 72 pops 69 and 71`,
  },
  implementation: [
    {
      title: "Stack",
      code: `class Stack:
    def __init__(self):
        self._items: list = []

    def push(self, x) -> None:         # O(1) amortised
        self._items.append(x)

    def pop(self):                     # O(1)
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):                    # O(1)
        if not self._items:
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self) -> bool:
        return not self._items

    def __len__(self) -> int:
        return len(self._items)`,
    },
    {
      title: "Monotonic stack: next greater element",
      description:
        "For each index, find the distance to the next strictly greater value (the 'Daily Temperatures' template). The stack stores **indices** whose answer is still unknown, in decreasing value order.",
      code: `def next_greater_distance(nums: list[int]) -> list[int]:
    ans = [0] * len(nums)
    stack: list[int] = []                  # indices still waiting for a greater value

    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:   # x is the "next greater" for everything it beats
            j = stack.pop()
            ans[j] = i - j
        stack.append(i)
    return ans                             # leftovers never found a greater value -> stay 0`,
    },
    {
      title: "Matching brackets",
      code: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:                    # closing bracket
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)               # opening bracket
    return not stack                       # leftover openers -> invalid`,
    },
  ],
  stdlib: [
    {
      title: "list is already a stack",
      code: `stack = []
stack.append(1)        # push
stack.append(2)
stack[-1]              # peek -> 2
stack.pop()            # pop  -> 2
not stack              # empty check

# Also available (thread-safe): queue.LifoQueue
# Avoid list.pop(0) / list.insert(0, x): they are O(n). Use deque for that.`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "only the top is directly reachable (peek is O(1))" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(n)", note: "push; worst case is an occasional array resize (amortised O(1))" },
    { operation: "Delete", average: "O(1)", worst: "O(1)", note: "pop from the top" },
  ],
  reachFor: [
    { keyword: "“valid parentheses”, “nested”, “balanced”", why: "last opened must close first" },
    { keyword: "“next greater / smaller element”", why: "monotonic stack" },
    { keyword: "“daily temperatures”, “stock span”", why: "monotonic stack of indices" },
    { keyword: "“largest rectangle in histogram”", why: "increasing stack of bars" },
    { keyword: "“undo”, “evaluate expression”, “reverse Polish notation”", why: "operands on a stack" },
    { keyword: "“simulate recursion iteratively”", why: "explicit stack replaces call stack" },
    { keyword: "“min/max so far” with push/pop", why: "store (value, current_min) pairs" },
  ],
  relatedProblems: ["valid-parentheses", "min-stack", "daily-temperatures", "largest-rectangle-in-histogram"],
};
