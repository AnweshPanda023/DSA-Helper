import type { DataStructure, DataStructureId } from "@/types/dsa";
import { DS_VISUAL, OPERATIONS } from "./operations";

/* ====================================================================== */
/*  1. Dynamic Array / String                                              */
/* ====================================================================== */
const dynamicArray: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "dynamic-array",
  name: "Dynamic Array / String",
  tagline: "One contiguous block of memory: jump to any index instantly, pay to insert or delete in the middle.",
  mentalModel: {
    analogy:
      "A row of numbered lockers in a school hallway. Locker #5 is exactly five doors from locker #0, so you can walk straight to it without opening the others. But if you want to squeeze a new locker in at position 2, every locker after it has to slide down one spot. When the hallway is full, the school builds a hallway twice as long and moves everything over.",
    memoryLayout: "contiguous",
    memoryExplanation:
      "Elements sit side by side in one block of RAM. The address of element i is `start + i * element_size`, so access is a single arithmetic step — O(1) — and scanning is very CPU-cache friendly. Python's `list` actually stores contiguous *pointers* to objects, which behaves the same for complexity. When the block is full, the array allocates a new block (about 1.125x–2x bigger), copies everything over and frees the old one. That occasional O(n) copy is spread across many appends, giving O(1) *amortised* append. Strings are the same idea but **immutable** in Python: every 'change' builds a brand-new string.",
    diagram: `index:     0     1     2     3     4     5   (capacity 6, size 4)
         [ 10 ][ 20 ][ 30 ][ 40 ][    ][    ]
address: 1000  1008  1016  1024  1032  1040     <- start + i * 8

insert 99 at index 1  ->  shift 20, 30, 40 one slot right  (O(n))
append 50             ->  write into the next free slot    (O(1))
append when full      ->  allocate bigger block, copy all  (O(n), rare)`,
  },
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(1)", note: "arr[i] is pointer arithmetic" },
    { operation: "Search", average: "O(n)", worst: "O(n)", note: "O(log n) only if the array is sorted (binary search)" },
    { operation: "Insert", average: "O(n)", worst: "O(n)", note: "shifts everything after the index. Appending at the end is O(1) amortised" },
    { operation: "Delete", average: "O(n)", worst: "O(n)", note: "shifts everything after the index. pop() from the end is O(1)" },
  ],
  signals: [
    { keyword: "“subarray”, “substring”, “contiguous”", why: "index ranges map directly onto slices, windows and two pointers" },
    { keyword: "“in place”, “O(1) extra space”", why: "swap and overwrite elements by index without allocating" },
    { keyword: "“sorted array”, “rotated array”", why: "random access is what makes binary search possible" },
    { keyword: "“matrix”, “grid”, “2-D array”", why: "a list of lists gives O(1) cell access by (row, col)" },
  ],
  implementation: [
    {
      title: "DynamicArray with doubling",
      description:
        "A fixed-size 'raw' block (`[None] * capacity`) plays the role of C memory. Indices are the only 'pointers' here.",
      code: `class DynamicArray:
    def __init__(self, capacity: int = 4):
        self._capacity = capacity
        self._size = 0
        self._data = [None] * capacity          # raw fixed-size block (like malloc)

    def __len__(self) -> int:
        return self._size

    def get(self, i: int):                      # O(1): index straight into the block
        if not 0 <= i < self._size:
            raise IndexError("index out of range")
        return self._data[i]

    def set(self, i: int, value) -> None:       # O(1)
        if not 0 <= i < self._size:
            raise IndexError("index out of range")
        self._data[i] = value

    def append(self, value) -> None:            # O(1) amortised
        if self._size == self._capacity:
            self._resize(self._capacity * 2)    # full -> double (rare, O(n))
        self._data[self._size] = value          # next free slot is exactly index 'size'
        self._size += 1

    def insert(self, i: int, value) -> None:    # O(n): make a hole at index i
        if self._size == self._capacity:
            self._resize(self._capacity * 2)
        for j in range(self._size, i, -1):      # walk RIGHT-TO-LEFT so we don't overwrite unread values
            self._data[j] = self._data[j - 1]
        self._data[i] = value
        self._size += 1

    def pop(self, i: int = -1):                 # O(1) at the end, O(n) elsewhere
        if self._size == 0:
            raise IndexError("pop from empty array")
        i = i % self._size                      # allow negative indexes like Python lists
        value = self._data[i]
        for j in range(i, self._size - 1):      # close the gap: shift LEFT
            self._data[j] = self._data[j + 1]
        self._data[self._size - 1] = None       # drop the stale reference
        self._size -= 1
        return value

    def _resize(self, new_capacity: int) -> None:
        new_data = [None] * new_capacity        # allocate a bigger block...
        for i in range(self._size):             # ...copy every element...
            new_data[i] = self._data[i]
        self._data = new_data                   # ...and abandon the old block
        self._capacity = new_capacity`,
    },
    {
      title: "Two-pointer reverse and in-place partition",
      description: "Because access is O(1), two indices can walk the array and swap in place.",
      code: `def reverse_in_place(arr: list) -> None:
    l, r = 0, len(arr) - 1
    while l < r:
        arr[l], arr[r] = arr[r], arr[l]      # swap through indexes; no extra array
        l += 1
        r -= 1


def move_zeros_to_end(nums: list[int]) -> None:
    write = 0                                # next slot that should receive a non-zero
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "list basics and their real costs",
        code: `nums = [3, 1, 4]
nums.append(1)            # O(1) amortised
nums.pop()                # O(1)   (last element)
nums.pop(0)               # O(n)   shifts everything -> use collections.deque instead
nums.insert(0, 9)         # O(n)
x in nums                 # O(n) membership test (use a set for O(1))
nums.sort()               # O(n log n), in place, stable
sorted(nums, reverse=True)# returns a NEW list
nums[1:3]                 # slice COPIES k elements -> O(k)
nums[::-1]                # reversed copy
len(nums), min(nums), max(nums), sum(nums)

import bisect
bisect.bisect_left(nums, 4)   # O(log n) on a SORTED list
bisect.insort(nums, 5)        # O(n) insert that keeps it sorted`,
      },
      {
        title: "Strings, 2-D grids and copying",
        code: `# Strings are immutable: s += c inside a loop is O(n^2) overall
parts = []
for ch in "hello":
    parts.append(ch.upper())
result = "".join(parts)        # O(n) - build with a list, join ONCE

s = "abcde"
s[::-1]                        # reverse
s == s[::-1]                   # palindrome check
ord("a"), chr(97)              # char <-> code (useful for 26-letter count arrays)
counts = [0] * 26
counts[ord("c") - ord("a")] += 1

# 2-D grid
rows, cols = 3, 4
grid = [[0] * cols for _ in range(rows)]   # CORRECT: one new row per iteration

# Copies
path = [1, 2]
snapshot = path[:]             # shallow copy (needed before saving a backtracking path)
copy_of_grid = [row[:] for row in grid]    # copy a 2-D list properly`,
      },
    ],
    gotchas: [
      {
        title: "[[0] * n] * m aliases every row",
        detail:
          "`grid = [[0] * 3] * 3` creates ONE row referenced three times, so `grid[0][0] = 1` changes all rows. Use `[[0] * 3 for _ in range(3)]`.",
      },
      {
        title: "Negative indexes silently wrap",
        detail:
          "`arr[-1]` is the last element, so an unchecked `i - 1` at i = 0 reads the wrong cell instead of raising. Always bounds-check (`0 <= i < n`) in grids and DP tables.",
      },
      {
        title: "list.pop(0) and list.insert(0, x) are O(n)",
        detail: "Queues built on a list degrade to O(n²). Use `collections.deque` for popleft/appendleft in O(1).",
      },
      {
        title: "Appending the same list object",
        detail:
          "`res.append(path)` stores a reference; later `path.pop()` mutates the saved answer too. Append a copy: `res.append(path[:])`.",
      },
    ],
  },
  problemMatch: {
    categories: ["two-pointers", "sliding-window"],
    titleKeywords: ["Subarray", "Matrix", "Rotate Image", "Spiral", "Product of Array", "Plus One", "Substring"],
    pinned: ["two-sum-ii-input-array-is-sorted", "product-of-array-except-self", "longest-substring-without-repeating-characters"],
  },
};

/* ====================================================================== */
/*  2. Hash Map & Hash Set                                                 */
/* ====================================================================== */
const hashMap: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "hash-map",
  name: "Hash Map & Hash Set",
  tagline: "Instant lookup by key: the number one way to trade memory for speed.",
  mentalModel: {
    analogy:
      "A coat-check room. You hand over a coat and get a numbered ticket; later the ticket tells the attendant exactly which hook to check, with no searching through every coat. The ticket number is the hash of your key. A hash set is the same room where you only care whether a ticket exists.",
    memoryLayout: "hybrid",
    memoryExplanation:
      "Internally it's an array of buckets (contiguous) holding references to entries (pointers). A hash function turns the key into a big integer and `hash % capacity` picks the bucket. If two keys land in the same bucket (a collision), the bucket chains a small list, or the table probes for the next free slot (CPython uses open addressing). When the table passes roughly 2/3 full it doubles and re-inserts everything, which is why inserts are O(1) *amortised*. Keys must be hashable (immutable): ints, strings and tuples work, lists don't.",
    diagram: `keys:   "cat"   "dog"   "emu"
          |       |       |
        hash()  hash()  hash()     -> big integers
          |       |       |
        % 8     % 8     % 8        -> bucket index
          v       v       v
 index:  0   1   2   3   4   5   6   7
       [   ][cat][   ][   ][dog][emu][   ][   ]
collision? chain a list in the bucket, or probe the next slot`,
  },
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(n)", note: "lookup by key. Worst case: every key collides" },
    { operation: "Search", average: "O(1)", worst: "O(n)", note: "key in d. Searching by VALUE is O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(n)", note: "amortised; a resize costs O(n) occasionally" },
    { operation: "Delete", average: "O(1)", worst: "O(n)" },
  ],
  signals: [
    { keyword: "“have I seen this before?”, “duplicate”", why: "O(1) membership with a set" },
    { keyword: "“count”, “frequency”, “most common”", why: "Counter / dict of counts" },
    { keyword: "“two numbers that add to a target”", why: "store complements while scanning" },
    { keyword: "“group by …”, “anagrams”, “cache / memoise”", why: "canonical key to value; map state to answer" },
  ],
  implementation: [
    {
      title: "HashMap with separate chaining and resizing",
      description: "The bucket array is contiguous; each bucket holds a chain of [key, value] pairs.",
      code: `class HashMap:
    def __init__(self, capacity: int = 8):
        self._buckets: list[list[list]] = [[] for _ in range(capacity)]   # array of chains
        self._size = 0

    def _bucket(self, key) -> list[list]:
        return self._buckets[hash(key) % len(self._buckets)]   # hash -> index into the array

    def put(self, key, value) -> None:
        bucket = self._bucket(key)
        for pair in bucket:                    # walk the chain (usually 0-2 entries)
            if pair[0] == key:                 # same key -> overwrite
                pair[1] = value
                return
        bucket.append([key, value])            # new key -> extend the chain
        self._size += 1
        if self._size / len(self._buckets) > 0.75:
            self._resize()                     # keep chains short so ops stay O(1)

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default

    def remove(self, key) -> bool:
        bucket = self._bucket(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self._size -= 1
                return True
        return False

    def __contains__(self, key) -> bool:
        return any(k == key for k, _ in self._bucket(key))

    def __len__(self) -> int:
        return self._size

    def _resize(self) -> None:
        old = self._buckets
        self._buckets = [[] for _ in range(len(old) * 2)]
        self._size = 0
        for bucket in old:                     # bucket index = hash % capacity, so everything must be re-inserted
            for k, v in bucket:
                self.put(k, v)`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "dict, set, defaultdict, Counter",
        code: `from collections import defaultdict, Counter

seen = {}                         # dict
seen["a"] = 1
"a" in seen                       # O(1)
seen.get("z", 0)                  # safe lookup with a default
seen.setdefault("k", []).append(1)
del seen["a"]
for key, val in seen.items(): ...

unique = set()                    # NOT {} - that's an empty dict
unique.add(4)
unique & {2, 3}                   # intersection;  | union;  - difference

groups = defaultdict(list)        # missing key -> new []
groups["".join(sorted("eat"))].append("eat")

freq = Counter("mississippi")     # Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})
freq["z"]                         # 0 (no KeyError)
freq.most_common(2)               # [('i', 4), ('s', 4)]
Counter("abc") == Counter("cab")  # anagram check`,
      },
      {
        title: "Common idioms",
        code: `# Two Sum in one pass
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i

# Prefix sum + hash map: count subarrays summing to k
def subarray_sum(nums, k):
    counts, prefix, total = defaultdict(int), 0, 0
    counts[0] = 1                  # the empty prefix
    for x in nums:
        prefix += x
        total += counts[prefix - k]
        counts[prefix] += 1
    return total`,
      },
    ],
    gotchas: [
      {
        title: "Mutable keys are not allowed",
        detail: "Lists and dicts are unhashable. Use a tuple (`tuple(row)`) or a string (`\"\".join(sorted(w))`) as the key.",
      },
      {
        title: "Mutating a dict while iterating it",
        detail: "Adding or removing keys during `for k in d` raises RuntimeError. Iterate over `list(d)` instead.",
      },
      {
        title: "defaultdict creates keys on read",
        detail: "`d[missing]` inserts the key. Use `key in d` or `d.get(key)` when you only want to check.",
      },
      {
        title: "{} is a dict, not a set",
        detail: "Write `set()` for an empty set. `{1, 2}` is a set; `{}` is a dict.",
      },
    ],
  },
  problemMatch: {
    categories: ["arrays-hashing"],
    titleKeywords: ["LRU", "Time Based", "Anagram"],
    pinned: ["two-sum", "group-anagrams", "longest-consecutive-sequence"],
  },
};

/* ====================================================================== */
/*  3. Linked List (Singly & Doubly)                                       */
/* ====================================================================== */
const linkedList: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "linked-list",
  name: "Linked List (Singly & Doubly)",
  tagline: "A chain of nodes: cheap to splice when you hold a node, slow to reach the k-th item.",
  mentalModel: {
    analogy:
      "A scavenger hunt. Each clue (node) holds a prize and tells you where the next clue is hidden. You can't jump to clue #7; you must follow clues 1 through 6. But inserting a new clue mid-hunt only means rewriting one note. A doubly linked list gives each clue a second note pointing back to the previous clue, like a subway line you can ride in both directions.",
    memoryLayout: "pointers",
    memoryExplanation:
      "Each node is a separate object somewhere on the heap holding a value and a reference to the next node (and to the previous node in a doubly linked list). Nodes are NOT contiguous, so there is no index arithmetic: reaching position k means following k pointers. Insert or delete re-points one or two references and shifts nothing, so it is O(1) *if you already hold the node*. The cost: extra memory per node for pointers and poor cache locality.",
    diagram: `Singly:   head
           |
           v
         [3|*]--->[7|*]--->[1|*]--->[9|None]

Doubly:  None<--[3]<-->[7]<-->[1]<-->[9]-->None
                 ^head                  ^tail

insert 5 after 7 (singly):  new = Node(5, next=n7.next);  n7.next = new`,
  },
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "the k-th node needs k hops" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(n)", note: "O(1) at the head or when you hold the previous node; O(n) to walk to the position" },
    { operation: "Delete", average: "O(1)", worst: "O(n)", note: "O(1) once you hold the previous node (or the node itself in a doubly list)" },
  ],
  signals: [
    { keyword: "“reverse”, “reorder”, “rotate” a list in place", why: "pointer rewiring with O(1) extra space" },
    { keyword: "“cycle”, “loop”, “middle node”, “k-th from the end”", why: "fast and slow pointers" },
    { keyword: "“merge two sorted lists”", why: "dummy head and a tail pointer" },
    { keyword: "“LRU cache”, “O(1) remove from the middle”", why: "doubly linked list plus a hash map" },
  ],
  implementation: [
    {
      title: "Singly linked list with dummy head",
      description: "Every `next` is a pointer to another heap object. The dummy head removes the special case of deleting the first node.",
      code: `class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None):
        self.val = val
        self.next = next                       # POINTER to the next node (or None at the tail)


class LinkedList:
    def __init__(self):
        self.head: ListNode | None = None
        self.size = 0

    def push_front(self, val: int) -> None:    # O(1): only the head pointer changes
        self.head = ListNode(val, self.head)
        self.size += 1

    def push_back(self, val: int) -> None:     # O(n) without a tail pointer
        node = ListNode(val)
        if self.head is None:
            self.head = node
        else:
            cur = self.head
            while cur.next:                    # follow pointers to the last node
                cur = cur.next
            cur.next = node
        self.size += 1

    def remove(self, val: int) -> bool:        # O(n) to find, O(1) to unlink
        dummy = ListNode(next=self.head)       # dummy head: deleting the head is no longer special
        prev, cur = dummy, self.head
        while cur:
            if cur.val == val:
                prev.next = cur.next           # skip over cur: nothing points at it any more
                self.head = dummy.next
                self.size -= 1
                return True
            prev, cur = cur, cur.next
        return False

    def reverse(self) -> None:                 # O(n) time, O(1) space
        prev, cur = None, self.head
        while cur:
            nxt = cur.next                     # SAVE the next pointer before we overwrite it
            cur.next = prev                    # flip the arrow
            prev, cur = cur, nxt
        self.head = prev

    def __iter__(self):
        cur = self.head
        while cur:
            yield cur.val
            cur = cur.next`,
    },
    {
      title: "Doubly linked list (the core of an LRU cache)",
      description: "Two sentinel nodes (head and tail) mean every real node always has a prev and a next, so splicing never needs None checks.",
      code: `class DNode:
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev: "DNode | None" = None       # pointer BACKWARDS
        self.next: "DNode | None" = None       # pointer FORWARDS


class DoublyLinkedList:
    def __init__(self):
        self.head, self.tail = DNode(), DNode()  # sentinels: never hold real data
        self.head.next, self.tail.prev = self.tail, self.head

    def add_front(self, node: DNode) -> None:    # O(1): insert right after the head sentinel
        node.prev, node.next = self.head, self.head.next
        self.head.next.prev = node               # 1) old first node points back at the new node
        self.head.next = node                    # 2) head sentinel points forward at the new node

    def remove(self, node: DNode) -> None:       # O(1): we hold the node, so no search is needed
        node.prev.next = node.next               # the neighbours point at each other now
        node.next.prev = node.prev

    def pop_back(self) -> DNode:                 # evict the least recently used
        node = self.tail.prev
        self.remove(node)
        return node`,
    },
    {
      title: "Fast and slow pointers (cycle and middle)",
      code: `def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:         # guard BOTH: fast jumps two nodes
        slow = slow.next
        fast = fast.next.next
        if slow is fast:              # they can only meet inside a cycle
            return True
    return False


def middle(head: ListNode | None) -> ListNode | None:
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow                       # fast moved 2x as far -> slow is at the midpoint`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "No built-in linked list: use deque or your own ListNode",
        description:
          "`collections.deque` is a doubly linked list of blocks. It gives O(1) at both ends but O(n) indexing in the middle. In interviews you almost always define `ListNode` yourself.",
        code: `from collections import deque

d = deque([1, 2, 3])
d.appendleft(0)        # O(1)
d.append(4)            # O(1)
d.popleft()            # O(1)
d.pop()                # O(1)
d.rotate(1)            # rotate right by 1
d[2]                   # works, but O(n) in the middle

# LRU cache: OrderedDict is a hash map + doubly linked list
from collections import OrderedDict
cache = OrderedDict()
cache["a"] = 1
cache.move_to_end("a")             # mark as most recently used  - O(1)
cache.popitem(last=False)          # evict the least recently used - O(1)`,
      },
      {
        title: "Dummy-head merge (the most reused linked-list snippet)",
        code: `def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    dummy = tail = ListNode()          # dummy avoids "is the result list empty yet?" branches
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next   # splice a's node onto the result
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b                 # attach whichever list still has nodes
    return dummy.next`,
      },
    ],
    gotchas: [
      {
        title: "Save .next before overwriting it",
        detail: "When reversing, `cur.next = prev` destroys the only pointer to the rest of the list. Store `nxt = cur.next` first.",
      },
      {
        title: "Guard both fast and fast.next",
        detail: "`while fast and fast.next` avoids `AttributeError: NoneType has no attribute next` on even and odd lengths.",
      },
      {
        title: "Return dummy.next, not dummy",
        detail: "The dummy node is scaffolding. The real head is `dummy.next`.",
      },
      {
        title: "Cycles break naive loops",
        detail: "A list with a cycle makes `while cur: cur = cur.next` run forever. Detect cycles first (Floyd) when the problem allows them.",
      },
    ],
  },
  problemMatch: {
    categories: ["linked-list"],
    titleKeywords: ["LRU"],
    pinned: ["reverse-linked-list", "linked-list-cycle", "lru-cache"],
  },
};

/* ====================================================================== */
/*  4. Stack & Monotonic Stack                                             */
/* ====================================================================== */
const stack: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "stack",
  name: "Stack & Monotonic Stack",
  tagline: "Last in, first out: the natural shape of nesting, undo, and 'next greater element'.",
  mentalModel: {
    analogy:
      "A stack of cafeteria plates: you only add or remove at the top, so the plate you placed last is the first you take. Nested brackets work the same way, because the most recently opened bracket must be the first one closed. A monotonic stack is a stack where you refuse to keep plates out of order: whenever a new plate breaks the order, you remove the smaller plates beneath it first.",
    memoryLayout: "contiguous",
    memoryExplanation:
      "In Python a stack is just a `list`: `append()` writes to the next free slot and `pop()` removes the last one. Both touch only the END of a contiguous array, so nothing shifts and each is O(1) amortised. (A linked-list stack with the head as the top works too, using pointers instead.) The call stack that powers recursion is literally this structure. A monotonic stack stores indices in sorted value order; each element is pushed once and popped at most once, so a full pass is O(n).",
    diagram: `push 3, push 5, push 8, pop -> 8

top ->  [ 8 ]
        [ 5 ]
        [ 3 ]

Monotonic (decreasing) stack, temps [73, 74, 75, 71, 69, 72]
  74 arrives -> pops 73 (73 just found its warmer day)
  75 arrives -> pops 74
  71, 69 are pushed (still decreasing); 72 pops 69 and 71`,
  },
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "only the top is reachable. peek is O(1)" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(1)", note: "push (amortised)" },
    { operation: "Delete", average: "O(1)", worst: "O(1)", note: "pop from the top" },
  ],
  signals: [
    { keyword: "“valid parentheses”, “nested”, “balanced”", why: "the most recent opener must close first" },
    { keyword: "“next greater / smaller element”", why: "monotonic stack answers it in one pass" },
    { keyword: "“daily temperatures”, “stock span”, “largest rectangle”", why: "monotonic stack of indices" },
    { keyword: "“evaluate expression”, “undo”, “simulate recursion”", why: "operands or state pushed and popped in order" },
  ],
  implementation: [
    {
      title: "Stack on a Python list",
      description: "The list's last slot is the top. `append` and `pop` only touch that end, so no elements shift.",
      code: `class Stack:
    def __init__(self):
        self._items: list = []           # contiguous array; index -1 is the top

    def push(self, x) -> None:           # O(1) amortised: write to the next free slot
        self._items.append(x)

    def pop(self):                       # O(1): shrink the size by one
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):                      # O(1): look without removing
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
        "Store INDICES whose answer is still unknown, kept in decreasing value order. The element that breaks the order is the answer for everything it pops.",
      code: `def next_greater_distance(nums: list[int]) -> list[int]:
    ans = [0] * len(nums)
    stack: list[int] = []                    # indices still waiting for a greater value

    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x: # x is the "next greater" for everything it beats
            j = stack.pop()
            ans[j] = i - j                   # distance, not value: that's why we store indices
        stack.append(i)
    return ans                               # leftovers never found a greater value -> stay 0`,
    },
    {
      title: "Matching brackets",
      code: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:                      # closing bracket
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)                 # opening bracket
    return not stack                         # leftover openers -> invalid`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "list is already a stack",
        code: `stack = []
stack.append(1)        # push
stack.append(2)
stack[-1]              # peek -> 2
stack.pop()            # pop  -> 2
not stack              # empty check  (don't write len(stack) == 0)

# Monotonic stack skeleton
for i, x in enumerate(nums):
    while stack and nums[stack[-1]] < x:   # flip < to > for "next smaller"
        j = stack.pop()
        ...                                # answer for j is found
    stack.append(i)

# Min stack: store (value, min_so_far) pairs
min_stack = []
min_stack.append((5, 5))
val = 3
min_stack.append((val, min(val, min_stack[-1][1])))

# Thread-safe variant (rarely needed): queue.LifoQueue`,
      },
    ],
    gotchas: [
      {
        title: "peek or pop on an empty list raises IndexError",
        detail: "Always guard with `if stack` before `stack[-1]` or `stack.pop()`.",
      },
      {
        title: "Store indices, not values, in a monotonic stack",
        detail: "You can recover the value from the index (`nums[i]`) but not vice versa, and most answers need distances.",
      },
      {
        title: "Strict vs non-strict comparison",
        detail: "`<` vs `<=` decides how duplicates behave (e.g. in largest rectangle, or whether equal temperatures count as warmer).",
      },
      {
        title: "Flush the stack at the end",
        detail: "Leftover elements never met a greater value. Either their answer is the default, or append a sentinel (like height 0) to flush them.",
      },
    ],
  },
  problemMatch: {
    categories: ["stack"],
    titleKeywords: ["Parenthes", "Histogram", "Temperatures"],
    pinned: ["valid-parentheses", "min-stack", "daily-temperatures"],
  },
};

/* ====================================================================== */
/*  5. Queue & Deque                                                       */
/* ====================================================================== */
const queueDeque: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "queue-deque",
  name: "Queue & Deque",
  tagline: "First in, first out: fairness, level-by-level exploration, and sliding-window bookkeeping.",
  mentalModel: {
    analogy:
      "A line at a coffee shop: people join at the back and are served from the front. A deque (double-ended queue) is a line where people may join or leave from EITHER end, like a deck of cards you can deal from the top or the bottom.",
    memoryLayout: "hybrid",
    memoryExplanation:
      "A Python `list` is a poor queue: `pop(0)` shifts every remaining element left, which costs O(n). A real queue needs O(1) at both ends. `collections.deque` is a doubly linked list of fixed-size blocks (pointers between blocks, contiguous inside each block), so `append` and `popleft` never shift anything. The classic from-scratch alternative is a ring buffer: a fixed array plus a `head` index and a `size`; indexes wrap around using modulo, so no element ever moves.",
    diagram: `Ring buffer (capacity 5)           deque (blocks of ~64 slots)

 index:  0   1   2   3   4         <-> [block] <-> [block] <-> [block] <->
        [ ] [B] [C] [D] [ ]        popleft                       append
             ^head      ^tail
 enqueue E -> writes index (head + size) % 5`,
  },
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "only the ends are O(1); indexing a deque's middle is O(n)" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(1)", note: "enqueue / append / appendleft" },
    { operation: "Delete", average: "O(1)", worst: "O(1)", note: "dequeue / popleft (list.pop(0) would be O(n))" },
  ],
  signals: [
    { keyword: "“level order”, “layer by layer”, “shortest path” (unweighted)", why: "BFS processes nodes in distance order via a queue" },
    { keyword: "“minimum minutes / steps until all …”, “rotting”, “spreads”", why: "multi-source BFS: seed the queue with every source" },
    { keyword: "“sliding window maximum / minimum”", why: "monotonic deque drops useless candidates" },
    { keyword: "“process in arrival order”, “topological sort (Kahn)”", why: "FIFO fairness / zero in-degree queue" },
  ],
  implementation: [
    {
      title: "Queue as a ring buffer",
      description: "`head` and `size` are the only 'pointers', both plain array indexes. Modulo makes them wrap around the end of the array.",
      code: `class RingQueue:
    def __init__(self, capacity: int = 8):
        self._buf = [None] * capacity          # fixed contiguous block
        self._head = 0                         # index of the FRONT element
        self._size = 0

    def enqueue(self, x) -> None:              # O(1) amortised
        if self._size == len(self._buf):
            self._grow()
        tail = (self._head + self._size) % len(self._buf)   # wrap around the end of the array
        self._buf[tail] = x
        self._size += 1

    def dequeue(self):                         # O(1): just advance head, nothing shifts
        if self._size == 0:
            raise IndexError("dequeue from empty queue")
        x = self._buf[self._head]
        self._buf[self._head] = None           # release the reference
        self._head = (self._head + 1) % len(self._buf)
        self._size -= 1
        return x

    def peek(self):
        if self._size == 0:
            raise IndexError("peek from empty queue")
        return self._buf[self._head]

    def _grow(self) -> None:
        n = len(self._buf)
        # unroll the ring into a bigger array starting at index 0
        self._buf = [self._buf[(self._head + i) % n] for i in range(self._size)] + [None] * n
        self._head = 0

    def __len__(self) -> int:
        return self._size`,
    },
    {
      title: "Monotonic deque: sliding window maximum",
      description:
        "The deque holds INDICES in decreasing value order, so the front is always the current window's maximum. Values that can never be a maximum are removed from the back.",
      code: `from collections import deque

def sliding_window_max(nums: list[int], k: int) -> list[int]:
    dq: deque[int] = deque()                 # indices; nums[dq[0]] is the window max
    out: list[int] = []

    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:      # smaller older values can never beat x -> drop from the BACK
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:                   # front index slid out of the window -> drop from the FRONT
            dq.popleft()
        if i >= k - 1:                       # first full window is complete
            out.append(nums[dq[0]])
    return out`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "collections.deque (always use this for queues)",
        code: `from collections import deque

q = deque()
q.append("a")          # enqueue at the right - O(1)
q.append("b")
q.popleft()            # dequeue from the left - O(1) -> "a"
q.appendleft("z")      # deques work from both ends
q.pop()                # pop from the right
q[0], q[-1]            # peek front / back
len(q), bool(q)

q = deque([1, 2, 3], maxlen=2)   # bounded: old items fall off the other end -> deque([2, 3])

# BFS skeleton
queue = deque([start])
seen = {start}
while queue:
    node = queue.popleft()
    for nxt in neighbors(node):
        if nxt not in seen:
            seen.add(nxt)             # mark on ENQUEUE
            queue.append(nxt)

# queue.Queue is thread-safe and blocking: only for producer/consumer threads
# priority queue? see the Heap entry (heapq / queue.PriorityQueue)`,
      },
    ],
    gotchas: [
      {
        title: "Never use list.pop(0) as a queue",
        detail: "It is O(n) per pop, so BFS on large inputs becomes O(n²) and times out. Use `deque.popleft()`.",
      },
      {
        title: "Mark visited when you enqueue, not when you pop",
        detail: "Otherwise a node can be added to the queue many times by different neighbours.",
      },
      {
        title: "Snapshot len(queue) for level-order",
        detail: "`for _ in range(len(queue))` fixes the level size before you start appending children.",
      },
      {
        title: "Indexing the middle of a deque is O(n)",
        detail: "`d[i]` is fast near the ends but walks blocks in the middle. Don't use a deque as a random-access array.",
      },
    ],
  },
  problemMatch: {
    titleKeywords: ["Level Order", "Right Side View", "Sliding Window Maximum", "Task Scheduler"],
    pinned: ["number-of-islands", "rotting-oranges", "sliding-window-maximum", "binary-tree-level-order-traversal"],
  },
};

/* ====================================================================== */
/*  6. Binary Heap / Priority Queue                                        */
/* ====================================================================== */
const heap: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "heap",
  name: "Binary Heap / Priority Queue",
  tagline: "A pile that always hands you the smallest (or largest) item first, without fully sorting.",
  mentalModel: {
    analogy:
      "An emergency room triage desk. Patients arrive in any order, but whenever a doctor is free the most urgent patient is seen next. The desk doesn't keep a perfectly sorted list; it only guarantees that the most urgent patient is at the front, and re-arranges a tiny bit whenever someone arrives or leaves.",
    memoryLayout: "contiguous",
    memoryExplanation:
      "A binary heap is a complete binary tree stored FLAT in an array: no node objects and no pointers. For the node at index `i`: left child = `2i + 1`, right child = `2i + 2`, parent = `(i - 1) // 2`. The heap property says every parent is <= its children (min-heap), so the minimum is always at index 0. Push appends at the end and 'sifts up'; pop swaps the root with the last element, removes it, and 'sifts down'. Each walks one root-to-leaf path: O(log n). Python's `heapq` is a MIN-heap only.",
    diagram: `Tree view                 Array view (what's really in memory)

        1                  index:  0  1  2  3  4  5  6
      /   \\                value: [1, 3, 2, 7, 4, 5, 9]
     3     2
    / \\   / \\               children of i -> 2i+1, 2i+2
   7   4 5   9              parent of i   -> (i-1)//2

push 0: append at index 7, sift UP while smaller than its parent`,
  },
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(1)", note: "peek at the min/max (heap[0]). Arbitrary k-th element is not supported" },
    { operation: "Search", average: "O(n)", worst: "O(n)", note: "no ordering between siblings, so you must scan" },
    { operation: "Insert", average: "O(log n)", worst: "O(log n)", note: "heappush: append and sift up" },
    { operation: "Delete", average: "O(log n)", worst: "O(log n)", note: "heappop the root. Deleting an arbitrary item is O(n)" },
  ],
  complexityNote: "Building a heap from n items with heapify is O(n), not O(n log n).",
  signals: [
    { keyword: "“top K”, “K largest / smallest / most frequent”", why: "keep a heap of size K and discard the rest" },
    { keyword: "“Kth largest element” (in a stream)", why: "min-heap of size K: the root is the answer" },
    { keyword: "“merge K sorted lists / arrays”", why: "heap holds the current head of each list" },
    { keyword: "“median of a stream”, “schedule by priority / earliest deadline”", why: "two heaps balance halves; heap picks the next-best task" },
  ],
  implementation: [
    {
      title: "MinHeap stored in a flat array",
      description: "No pointers at all: parent and child positions are computed from the index.",
      code: `class MinHeap:
    def __init__(self):
        self.a: list[int] = []                    # the whole tree lives in this array

    def push(self, x: int) -> None:               # O(log n)
        self.a.append(x)                          # 1) put it in the first free leaf slot
        self._sift_up(len(self.a) - 1)            # 2) bubble it up to restore the heap property

    def pop(self) -> int:                         # O(log n)
        if not self.a:
            raise IndexError("pop from empty heap")
        top = self.a[0]
        last = self.a.pop()                       # remove the last leaf...
        if self.a:
            self.a[0] = last                      # ...and move it to the root
            self._sift_down(0)                    # then sink it to its correct level
        return top

    def peek(self) -> int:                        # O(1)
        return self.a[0]

    def _sift_up(self, i: int) -> None:
        while i > 0:
            parent = (i - 1) // 2                 # parent index by arithmetic, not by pointer
            if self.a[i] >= self.a[parent]:
                break                             # already <= its children -> done
            self.a[i], self.a[parent] = self.a[parent], self.a[i]
            i = parent

    def _sift_down(self, i: int) -> None:
        n = len(self.a)
        while True:
            left, right, smallest = 2 * i + 1, 2 * i + 2, i
            if left < n and self.a[left] < self.a[smallest]:
                smallest = left
            if right < n and self.a[right] < self.a[smallest]:
                smallest = right
            if smallest == i:
                break                             # both children are bigger -> heap property holds
            self.a[i], self.a[smallest] = self.a[smallest], self.a[i]
            i = smallest

    def __len__(self) -> int:
        return len(self.a)`,
    },
    {
      title: "Kth largest with a size-K min-heap",
      description: "The smallest of the K biggest values sits at the root, so it is the K-th largest overall.",
      code: `import heapq

def kth_largest(nums: list[int], k: int) -> int:
    heap: list[int] = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)       # evict the smallest -> only the K largest remain
    return heap[0]                    # smallest of the K largest = K-th largest`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "heapq cheatsheet (min-heap only)",
        code: `import heapq

h = []                              # a heap is just a list
heapq.heappush(h, 5)                # O(log n)
heapq.heappush(h, 1)
heapq.heappop(h)                    # O(log n) -> 1 (the SMALLEST)
h[0]                                # peek the min - O(1)

nums = [5, 3, 8, 1]
heapq.heapify(nums)                 # in place, O(n)

heapq.nlargest(2, nums)             # [8, 5]  - O(n log k)
heapq.nsmallest(2, nums)            # [1, 3]
heapq.heappushpop(h, 7)             # push then pop - faster than doing both
heapq.heapreplace(h, 7)             # pop then push

# MAX-heap trick: negate on the way in, negate on the way out
mx = []
heapq.heappush(mx, -10)
heapq.heappush(mx, -3)
largest = -heapq.heappop(mx)        # 10

# Tuples compare element by element: (priority, tie_breaker, payload)
heapq.heappush(h, (2, "task"))
heapq.heappush(h, (1, "urgent"))

# Merge K sorted iterables lazily
list(heapq.merge([1, 4], [2, 3], [0, 9]))   # [0, 1, 2, 3, 4, 9]`,
      },
      {
        title: "Dijkstra and merge-K patterns with heapq",
        code: `# Entries are (cost, node). Skip stale entries when you pop them.
heap = [(0, src)]
dist = {}
while heap:
    d, u = heapq.heappop(heap)
    if u in dist:
        continue                     # a cheaper path already finalised u
    dist[u] = d
    for v, w in graph[u]:
        if v not in dist:
            heapq.heappush(heap, (d + w, v))

# Merge K sorted lists: store (value, list_index, element_index)
# - the index breaks ties so Python never tries to compare ListNode objects`,
      },
    ],
    gotchas: [
      {
        title: "heapq is a MIN-heap: negate for max-heap",
        detail: "Push `-x` and negate again on pop. For tuples, negate the numeric field: `(-freq, word)`.",
      },
      {
        title: "Non-comparable payloads crash on ties",
        detail: "`(5, node_a)` vs `(5, node_b)` falls through to comparing the nodes and raises TypeError. Add a unique counter: `(5, i, node)`.",
      },
      {
        title: "heap[1] is NOT the second smallest",
        detail: "Only `heap[0]` is guaranteed. Siblings are unordered, so use `heapq.nsmallest(2, h)` for the two smallest.",
      },
      {
        title: "No decrease-key and no cheap remove",
        detail: "Use lazy deletion: push the new value and ignore stale entries when they surface.",
      },
    ],
  },
  problemMatch: {
    categories: ["heap"],
    titleKeywords: ["Kth", "Top K", "Median", "K Closest", "Merge k"],
    pinned: ["kth-largest-element-in-a-stream", "k-closest-points-to-origin", "find-median-from-data-stream"],
  },
};

/* ====================================================================== */
/*  7. Binary Tree & BST                                                   */
/* ====================================================================== */
const binaryTree: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "binary-tree",
  name: "Binary Tree & BST",
  tagline: "Each node splits the world in two: recursion's favourite shape, and a sorted structure when ordered.",
  mentalModel: {
    analogy:
      "A family tree turned upside down, where every person has at most two children. A Binary Search Tree adds a rule like a game of 'higher or lower': at every node, everything smaller is down the left branch and everything bigger is down the right, so each comparison throws away half of the remaining candidates.",
    memoryLayout: "pointers",
    memoryExplanation:
      "Every node is a heap object with a value and two references: `left` and `right` (either may be `None`). There is no index arithmetic; you reach a node only by walking pointers from the root. In a balanced tree the height is about log2(n), so BST operations are O(log n). But inserting sorted data into a plain BST builds a straight line (a linked list in disguise) with height n, making everything O(n). Self-balancing trees (AVL, Red-Black) prevent that. Most interview tree problems are solved by recursion: solve the left subtree, solve the right subtree, combine.",
    diagram: `        8                 BST rule: left < node < right
      /   \\
     3     10        in-order traversal of a BST = sorted order
    / \\      \\       3, 6, 8, 10, 14
   1   6      14
                      DFS: pre / in / post-order  (stack or recursion)
                      BFS: level order            (queue)`,
  },
  complexity: [
    { operation: "Access", average: "O(log n)", worst: "O(n)", note: "BST by key. A plain binary tree has no order, so it's O(n)" },
    { operation: "Search", average: "O(log n)", worst: "O(n)", note: "worst case = skewed tree (sorted insertions)" },
    { operation: "Insert", average: "O(log n)", worst: "O(n)" },
    { operation: "Delete", average: "O(log n)", worst: "O(n)" },
  ],
  complexityNote: "Traversing every node (DFS or BFS) is always O(n). Recursion uses O(h) stack space, where h is the height.",
  signals: [
    { keyword: "“tree”, “root”, “subtree”, “ancestor”, “depth / height”", why: "think recursion: combine results from left and right" },
    { keyword: "“level order”, “right side view”, “zigzag”", why: "BFS with a queue, one level at a time" },
    { keyword: "“binary SEARCH tree”, “kth smallest”, “validate BST”", why: "in-order traversal is sorted; carry (low, high) bounds" },
    { keyword: "“lowest common ancestor”, “diameter”, “path sum”", why: "post-order: return info upward, update a global answer" },
  ],
  implementation: [
    {
      title: "TreeNode and BST operations",
      description: "Every `left` / `right` is a pointer to another heap object. Recursion mirrors the tree's shape.",
      code: `class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val = val
        self.left = left                       # POINTER to the left child (or None)
        self.right = right                     # POINTER to the right child (or None)


class BST:
    def __init__(self):
        self.root: TreeNode | None = None

    def insert(self, val: int) -> None:        # O(h): walk down, attach at the first empty spot
        if self.root is None:
            self.root = TreeNode(val)
            return
        cur = self.root
        while True:
            if val < cur.val:                  # smaller -> go left
                if cur.left is None:
                    cur.left = TreeNode(val)   # found the empty pointer: hang the new node there
                    return
                cur = cur.left
            elif val > cur.val:                # bigger -> go right
                if cur.right is None:
                    cur.right = TreeNode(val)
                    return
                cur = cur.right
            else:
                return                         # ignore duplicates

    def contains(self, val: int) -> bool:      # O(h): each step discards half the tree (if balanced)
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def inorder(self) -> list[int]:            # left, node, right -> sorted order for a BST
        out: list[int] = []
        def go(node: TreeNode | None) -> None:
            if not node:
                return
            go(node.left)
            out.append(node.val)
            go(node.right)
        go(self.root)
        return out`,
    },
    {
      title: "Recursive DFS and iterative BFS",
      code: `from collections import deque

def max_depth(root: TreeNode | None) -> int:     # post-order: children first, then combine
    if not root:
        return 0                                 # base case: an empty tree has depth 0
    return 1 + max(max_depth(root.left), max_depth(root.right))


def level_order(root: TreeNode | None) -> list[list[int]]:
    if not root:
        return []
    levels, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):              # exactly the nodes of the current level
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels


def is_valid_bst(node: TreeNode | None, lo=float("-inf"), hi=float("inf")) -> bool:
    if not node:
        return True
    if not lo < node.val < hi:                   # must fit the bounds inherited from ALL ancestors
        return False
    return is_valid_bst(node.left, lo, node.val) and is_valid_bst(node.right, node.val, hi)`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "No built-in tree: define TreeNode, then use deque / stack / bisect",
        code: `from collections import deque

# BFS  -> deque
queue = deque([root])
while queue:
    node = queue.popleft()
    for child in (node.left, node.right):
        if child:
            queue.append(child)

# Iterative in-order DFS -> list as a stack
stack, cur, out = [], root, []
while cur or stack:
    while cur:                      # dive as far left as possible
        stack.append(cur)
        cur = cur.left
    cur = stack.pop()
    out.append(cur.val)             # visit
    cur = cur.right

# Sorted-container behaviour without writing a BST:
import bisect
arr = []
bisect.insort(arr, 5)               # keeps arr sorted (O(n) insert)
bisect.bisect_left(arr, 5)          # O(log n) search

# Build a tree from a LeetCode-style list: [1, 2, 3, None, 4]
def build(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    q, i = deque([root]), 1
    while q and i < len(values):
        node = q.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i]); q.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i]); q.append(node.right)
        i += 1
    return root`,
      },
    ],
    gotchas: [
      {
        title: "Validate a BST with bounds, not just parent",
        detail: "Checking only `left.val < node.val < right.val` misses violations deeper down. Pass `(low, high)` limits through the recursion.",
      },
      {
        title: "Always handle the None base case first",
        detail: "Nearly every tree recursion starts with `if not node: return ...`. Forgetting it gives AttributeError on leaves' children.",
      },
      {
        title: "Recursion depth on skewed trees",
        detail: "A 10,000-node linked-list-shaped tree overflows Python's default recursion limit (~1000). Mention an iterative version or `sys.setrecursionlimit`.",
      },
      {
        title: "Level-order needs len(queue) snapshotted",
        detail: "Take `size = len(queue)` BEFORE the inner loop; the queue grows while you append children.",
      },
    ],
  },
  problemMatch: {
    categories: ["trees"],
    titleKeywords: ["Binary Tree", "BST", "Binary Search Tree"],
    pinned: ["invert-binary-tree", "maximum-depth-of-binary-tree", "validate-binary-search-tree", "lowest-common-ancestor-of-a-binary-search-tree"],
  },
};

/* ====================================================================== */
/*  8. Trie (Prefix Tree)                                                  */
/* ====================================================================== */
const trie: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "trie",
  name: "Trie (Prefix Tree)",
  tagline: "A tree of letters: every word sharing a prefix shares a path.",
  mentalModel: {
    analogy:
      "A phone's autocomplete or a printed dictionary's thumb index. You don't scan every word: you follow the letters one at a time ('c' then 'a' then 't') and everything below that point shares your prefix. Words like 'car', 'card' and 'care' all walk the same c, a, r path before splitting.",
    memoryLayout: "pointers",
    memoryExplanation:
      "Each node represents one character position and stores a dictionary (or a 26-slot array) of child nodes keyed by the next character, plus a boolean `is_end` flag marking that a complete word ends here. The root is empty. Looking up a word of length L follows exactly L pointers, so the cost depends on the word length, NOT on how many words are stored. Shared prefixes are stored once, which can save memory when many words overlap.",
    diagram: `Words: car, card, care, cat           (* = is_end)

            (root)
               |
               c
               |
               a
             / | \\
            r* t*      'r' and 't' both end words
           / \\
          d*  e*

 startsWith("ca")  -> walk c, a: True
 search("ca")      -> walk c, a: is_end is False -> False`,
  },
  complexity: [
    { operation: "Access", average: "O(L)", worst: "O(L)", note: "L = length of the word/prefix, independent of the number of words" },
    { operation: "Search", average: "O(L)", worst: "O(L)", note: "exact word or prefix check" },
    { operation: "Insert", average: "O(L)", worst: "O(L)", note: "creates up to L new nodes" },
    { operation: "Delete", average: "O(L)", worst: "O(L)", note: "clear is_end; optionally prune empty branches" },
  ],
  complexityNote: "L is the word length. Space is O(total characters inserted) in the worst case, or O(26 · nodes) with fixed-size array children.",
  signals: [
    { keyword: "“prefix”, “startsWith”, “autocomplete”, “type-ahead”", why: "a prefix is a path in the trie" },
    { keyword: "“dictionary of words”, “search many words”", why: "prune a grid/DFS search as soon as no word has the prefix (Word Search II)" },
    { keyword: "“wildcard ‘.’ match”, “longest common prefix”", why: "branch into all children at a wildcard" },
    { keyword: "“maximum XOR of two numbers”", why: "a binary trie of bits finds the best partner greedily" },
  ],
  implementation: [
    {
      title: "Trie with dict children",
      description: "A node is just a dict of `char -> TrieNode` pointers plus an end-of-word flag.",
      code: `class TrieNode:
    def __init__(self):
        self.children: dict[str, "TrieNode"] = {}   # POINTERS: next letter -> child node
        self.is_end = False                         # does a complete word finish here?


class Trie:
    def __init__(self):
        self.root = TrieNode()                      # the root holds no character

    def insert(self, word: str) -> None:            # O(L)
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()      # create the missing branch
            node = node.children[ch]                # follow the pointer down one level
        node.is_end = True                          # mark the last node as a word ending

    def _walk(self, s: str) -> TrieNode | None:     # follow s; return the node it ends on (or None)
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if node is None:
                return None                         # path breaks: nothing has this prefix
        return node

    def search(self, word: str) -> bool:            # exact word must END here
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:     # prefix only needs the path to exist
        return self._walk(prefix) is not None

    def words_with_prefix(self, prefix: str) -> list[str]:
        start = self._walk(prefix)
        out: list[str] = []
        def collect(node: TrieNode, path: list[str]) -> None:
            if node.is_end:
                out.append(prefix + "".join(path))
            for ch, child in node.children.items():
                path.append(ch)
                collect(child, path)
                path.pop()                          # backtrack
        if start:
            collect(start, [])
        return out`,
    },
    {
      title: "Wildcard search ('.' matches any letter)",
      code: `def search_with_wildcard(root: TrieNode, word: str) -> bool:
    def dfs(i: int, node: TrieNode) -> bool:
        if i == len(word):
            return node.is_end
        ch = word[i]
        if ch == ".":                                # try EVERY child for a wildcard
            return any(dfs(i + 1, child) for child in node.children.values())
        child = node.children.get(ch)
        return child is not None and dfs(i + 1, child)
    return dfs(0, root)`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "Python has no trie: nested dicts or a TrieNode class",
        code: `# Fast interview trie: nested dicts, with a sentinel key marking the word end
END = "#"

def insert(root: dict, word: str) -> None:
    node = root
    for ch in word:
        node = node.setdefault(ch, {})     # create the child dict if missing
    node[END] = True

def search(root: dict, word: str) -> bool:
    node = root
    for ch in word:
        if ch not in node:
            return False
        node = node[ch]
    return END in node

def starts_with(root: dict, prefix: str) -> bool:
    node = root
    for ch in prefix:
        if ch not in node:
            return False
        node = node[ch]
    return True

# Fixed alphabet: 26-slot array is faster but uses more memory
children = [None] * 26
idx = ord("c") - ord("a")

# Simple prefix check on a few words needs no trie at all:
any(w.startswith("ca") for w in ["car", "cat"])   # O(total chars)`,
      },
    ],
    gotchas: [
      {
        title: "search() vs startsWith()",
        detail: "Reaching the end of a path is not enough for a full word: check `is_end`. 'app' is a prefix of 'apple' but is only a word if inserted.",
      },
      {
        title: "Sentinel key collisions in dict tries",
        detail: "If your END marker is a character that can appear in words, it collides with a real letter. Use `\"#\"` only when the alphabet excludes it.",
      },
      {
        title: "Backtrack the shared path",
        detail: "When collecting words with DFS, `path.pop()` after recursing, or later words keep earlier letters.",
      },
      {
        title: "Word Search II: prune the trie",
        detail: "Delete leaf nodes after finding a word, or the same words are found repeatedly and the search slows down.",
      },
    ],
  },
  problemMatch: {
    categories: ["tries"],
    titleKeywords: ["Trie", "Prefix", "Word Search II", "Word Dictionary"],
    pinned: ["implement-trie-prefix-tree", "design-add-and-search-words-data-structure", "word-search-ii"],
  },
};

/* ====================================================================== */
/*  9. Graph (Adjacency List & Matrix)                                     */
/* ====================================================================== */
const graph: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "graph",
  name: "Graph (Adjacency List & Matrix)",
  tagline: "Nodes and the connections between them: maps, networks, prerequisites, and every grid problem in disguise.",
  mentalModel: {
    analogy:
      "A subway map. Stations are vertices and the tracks between them are edges. An adjacency list is each station's own sign saying 'from here you can reach: A, B, C'. An adjacency matrix is the big chart in the corner with every station on both axes and a tick wherever a direct track exists. A grid is a graph whose neighbours are simply up, down, left and right.",
    memoryLayout: "hybrid",
    memoryExplanation:
      "Adjacency LIST: a dict (or array) mapping each node to a list of its neighbours: space O(V + E), ideal for sparse graphs. Iterating a node's neighbours costs its degree, and checking a specific edge costs O(degree). Adjacency MATRIX: a V x V contiguous 2-D array where `m[u][v]` is 1 (or the weight) if an edge exists: space O(V²), but edge lookup is O(1). Nodes that need to be visited are tracked with a `visited` set so cycles don't loop forever. Grids are never converted: use `(r, c)` with the four direction offsets.",
    diagram: `Edges: 0-1, 0-2, 1-3, 2-3

Adjacency list            Adjacency matrix
 0: [1, 2]                     0  1  2  3
 1: [0, 3]                 0 [ 0  1  1  0 ]
 2: [0, 3]                 1 [ 1  0  0  1 ]
 3: [1, 2]                 2 [ 1  0  0  1 ]
                           3 [ 0  1  1  0 ]

Grid neighbours of (r, c): (r+1, c) (r-1, c) (r, c+1) (r, c-1)`,
  },
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(V)", note: "list: neighbours of u; V = vertices" },
    { operation: "Search", average: "O(V + E)", worst: "O(V + E)", note: "BFS/DFS to find a node or path. Edge check: O(1) matrix, O(deg) list" },
    { operation: "Insert", average: "O(1)", worst: "O(V²)", note: "add an edge: O(1) in a list; add a vertex to a matrix: O(V²) rebuild" },
    { operation: "Delete", average: "O(deg)", worst: "O(V)", note: "remove an edge from a list; matrix edge removal is O(1)" },
  ],
  complexityNote: "Full traversal (BFS or DFS) is O(V + E) with a list and O(V²) with a matrix. E is at most V² in a dense graph.",
  signals: [
    { keyword: "“grid”, “islands”, “flood fill”, “maze”", why: "cells are nodes; the 4 neighbours are edges. Use DFS/BFS" },
    { keyword: "“prerequisites”, “dependencies”, “course schedule”", why: "directed graph: cycle detection / topological sort" },
    { keyword: "“connected”, “clone”, “network”, “friends”", why: "traverse with a visited set; union-find for components" },
    { keyword: "“shortest path”, “minimum cost to reach”", why: "BFS if unweighted, Dijkstra if weights" },
  ],
  implementation: [
    {
      title: "Graph with adjacency list and BFS / DFS",
      description: "`self.adj[u]` is the list of neighbours of u, so a 'pointer' from u to v is just the number v stored in that list.",
      code: `from collections import defaultdict, deque


class Graph:
    def __init__(self, directed: bool = False):
        self.directed = directed
        self.adj: dict[int, list[int]] = defaultdict(list)   # node -> neighbour list

    def add_edge(self, u: int, v: int) -> None:              # O(1)
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)                            # undirected = two arrows

    def bfs(self, start: int) -> list[int]:                  # O(V + E): visits nodes in distance order
        order, seen = [], {start}
        queue = deque([start])
        while queue:
            u = queue.popleft()
            order.append(u)
            for v in self.adj[u]:
                if v not in seen:                            # visited set prevents infinite loops on cycles
                    seen.add(v)
                    queue.append(v)
        return order

    def dfs(self, start: int) -> list[int]:                  # O(V + E): goes deep before wide
        order, seen = [], set()
        def go(u: int) -> None:
            seen.add(u)
            order.append(u)
            for v in self.adj[u]:
                if v not in seen:
                    go(v)
        go(start)
        return order`,
    },
    {
      title: "Adjacency matrix",
      description: "A contiguous V x V table: edge lookup is a single index operation.",
      code: `class MatrixGraph:
    def __init__(self, n: int, directed: bool = False):
        self.n = n
        self.directed = directed
        self.m = [[0] * n for _ in range(n)]       # m[u][v] != 0  <=>  edge u -> v  (weight or 1)

    def add_edge(self, u: int, v: int, w: int = 1) -> None:   # O(1)
        self.m[u][v] = w
        if not self.directed:
            self.m[v][u] = w

    def has_edge(self, u: int, v: int) -> bool:    # O(1): the matrix's big advantage
        return self.m[u][v] != 0

    def neighbors(self, u: int) -> list[int]:      # O(V): must scan an entire row
        return [v for v in range(self.n) if self.m[u][v]]`,
    },
    {
      title: "Grid DFS (flood fill) and topological sort",
      code: `def flood_fill(grid: list[list[str]], r: int, c: int) -> None:
    rows, cols = len(grid), len(grid[0])
    if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":
        return                                     # out of bounds or water/visited
    grid[r][c] = "0"                               # mark visited by overwriting
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        flood_fill(grid, r + dr, c + dc)


def topological_order(n: int, edges: list[list[int]]) -> list[int]:   # Kahn's algorithm
    adj = defaultdict(list)
    indeg = [0] * n
    for a, b in edges:                             # edge a -> b: a must come before b
        adj[a].append(b)
        indeg[b] += 1
    queue = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return order if len(order) == n else []        # shorter than n -> a cycle exists`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "Build graphs and traverse with defaultdict and deque",
        code: `from collections import defaultdict, deque

edges = [[0, 1], [0, 2], [1, 3]]

adj = defaultdict(list)
for a, b in edges:
    adj[a].append(b)
    adj[b].append(a)              # drop this line for a DIRECTED graph

weighted = defaultdict(list)      # node -> [(neighbour, weight)]
weighted[0].append((1, 7))

visited = set()                   # or [False] * n when nodes are 0..n-1

# Grid directions
DIRS = [(1, 0), (-1, 0), (0, 1), (0, -1)]
for dr, dc in DIRS:
    nr, nc = r + dr, c + dc
    if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited:
        ...

# Shortest path in an unweighted graph
dist = {src: 0}
q = deque([src])
while q:
    u = q.popleft()
    for v in adj[u]:
        if v not in dist:
            dist[v] = dist[u] + 1
            q.append(v)

# Dijkstra (weighted): heapq with (distance, node)`,
      },
    ],
    gotchas: [
      {
        title: "Forgetting the visited set",
        detail: "On a cyclic or undirected graph, BFS/DFS without `visited` loops forever or revisits nodes exponentially.",
      },
      {
        title: "Directed vs undirected edges",
        detail: "Undirected means add BOTH `u -> v` and `v -> u`. Course Schedule is directed: adding both directions invents false cycles.",
      },
      {
        title: "Disconnected graphs need an outer loop",
        detail: "Counting components or detecting cycles requires starting a traversal from every unvisited node, not just node 0.",
      },
      {
        title: "Grid bounds and ordering",
        detail: "Check `0 <= r < rows and 0 <= c < cols` BEFORE indexing `grid[r][c]`, and watch rows vs columns when the grid isn't square.",
      },
    ],
  },
  problemMatch: {
    categories: ["graphs", "advanced-graphs"],
    titleKeywords: ["Island", "Graph", "Course", "Ladder", "Network", "Flood"],
    pinned: ["number-of-islands", "clone-graph", "course-schedule", "pacific-atlantic-water-flow"],
  },
};

/* ====================================================================== */
/*  10. Union-Find (Disjoint Set Union)                                    */
/* ====================================================================== */
const unionFind: Omit<DataStructure, "visualId" | "operationSteps"> = {
  id: "union-find",
  name: "Union-Find (Disjoint Set Union)",
  tagline: "Answers 'are these two connected?' in nearly constant time, even as groups keep merging.",
  mentalModel: {
    analogy:
      "Friend circles at a growing party. Each circle has a leader. To check whether two people are in the same circle, ask each one who their leader is: same leader means same circle. To merge two circles, the leader of the smaller circle simply starts following the other leader. Over time, everyone learns to point straight at the top leader to skip the middle managers.",
    memoryLayout: "contiguous",
    memoryExplanation:
      "Two flat arrays indexed by element id: `parent[i]` is the 'pointer' to i's parent in a forest of trees (a root points to itself), and `rank[i]` (or `size[i]`) tracks tree size so we always attach the smaller tree under the larger. `find` follows parent links up to the root and *path compression* re-points every visited node straight at that root. With union by rank plus path compression, each operation is O(α(n)): the inverse Ackermann function, below 5 for any input that fits in the universe, so effectively constant.",
    diagram: `parent = [0, 0, 1, 3, 3, 4]        0   3
                                   / \\  / \\
 find(2): 2 -> 1 -> 0 (root)      1   ?  4  ?    (parent[i] points UP)
                                   |
 path compression: parent[2] = 0   2            after find(2): 2 points straight at 0

 union(2, 5): find roots (0 and 3), attach the smaller tree under the bigger`,
  },
  complexity: [
    { operation: "Access", average: "O(α(n))", worst: "O(log n)", note: "find(x): root lookup. α(n) is inverse Ackermann ≈ constant" },
    { operation: "Search", average: "O(α(n))", worst: "O(log n)", note: "connected(a, b) = find(a) == find(b)" },
    { operation: "Insert", average: "O(1)", worst: "O(1)", note: "make-set: parent[x] = x" },
    { operation: "Delete", average: "O(n)", worst: "O(n)", note: "unsupported. Splitting a group means rebuilding" },
  ],
  complexityNote: "Union is O(α(n)) amortised with union by rank and path compression. Without them, a chain makes find O(n). Building from scratch takes O(n) space.",
  signals: [
    { keyword: "“connected components”, “number of provinces / groups”", why: "each union merges two components; count them as you go" },
    { keyword: "“redundant connection”, “does adding this edge create a cycle?”", why: "if both endpoints share a root before union, the edge closes a cycle" },
    { keyword: "“merge accounts / groups with a shared element”", why: "union everything that shares a key" },
    { keyword: "“is it a valid tree?” (n nodes, n-1 edges, connected)", why: "union-find detects cycles and counts components in one pass" },
  ],
  implementation: [
    {
      title: "DSU with path compression and union by rank",
      description: "No node objects: `parent[i]` acts as the pointer to a parent, and a root is any `i` with `parent[i] == i`.",
      code: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))        # each element starts as its own root (a pointer to itself)
        self.rank = [0] * n                 # upper bound on tree height, used to keep trees shallow
        self.components = n                 # number of disjoint sets

    def find(self, x: int) -> int:          # follow parent pointers up to the root
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])   # PATH COMPRESSION: re-point x straight at the root
        return self.parent[x]

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                    # already in the same set (this edge would form a cycle)
        if self.rank[ra] < self.rank[rb]:   # UNION BY RANK: hang the shorter tree under the taller one
            ra, rb = rb, ra
        self.parent[rb] = ra                # rb's root now points at ra's root
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1              # equal heights: the merged tree grew by one
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)`,
    },
    {
      title: "Using it: cycle detection and component count",
      code: `def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    uf = UnionFind(len(edges) + 1)           # nodes are labelled 1..n
    for a, b in edges:
        if not uf.union(a, b):               # same root already -> this edge closes a cycle
            return [a, b]
    return []


def count_components(n: int, edges: list[list[int]]) -> int:
    uf = UnionFind(n)
    for a, b in edges:
        uf.union(a, b)
    return uf.components                     # decremented once per successful merge`,
    },
  ],
  stdlib: {
    samples: [
      {
        title: "No built-in DSU: write this 10-line version",
        description: "Short enough to type from memory in an interview. Iterative find avoids recursion limits.",
        code: `parent = list(range(n))
size = [1] * n

def find(x: int) -> int:
    while parent[x] != x:
        parent[x] = parent[parent[x]]    # path halving (compresses as it climbs)
        x = parent[x]
    return x

def union(a: int, b: int) -> bool:
    ra, rb = find(a), find(b)
    if ra == rb:
        return False
    if size[ra] < size[rb]:
        ra, rb = rb, ra
    parent[rb] = ra
    size[ra] += size[rb]                 # union by SIZE (an alternative to rank)
    return True

# Non-integer keys: use a dict
parent = {}
def find_key(x):
    parent.setdefault(x, x)
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

# Grid cells: flatten (r, c) -> r * cols + c`,
      },
    ],
    gotchas: [
      {
        title: "Always union ROOTS, not the raw inputs",
        detail: "Writing `parent[a] = b` skips the root lookup and corrupts the forest. Call `find` on both first.",
      },
      {
        title: "Path compression without rank still helps",
        detail: "But do both if asked about complexity. Compression alone gives O(log n) amortised; together they give O(α(n)).",
      },
      {
        title: "Components counter: decrement only on real merges",
        detail: "A union of two elements already in the same set must NOT change `components`; use the boolean return value.",
      },
      {
        title: "Directed graphs and deletions",
        detail: "Union-find handles undirected connectivity only. Directed cycle detection needs DFS/topological sort, and edge removal needs offline tricks.",
      },
    ],
  },
  problemMatch: {
    titleKeywords: ["Redundant Connection", "Connected Components", "Valid Tree", "Provinces"],
    pinned: ["redundant-connection", "number-of-connected-components-in-an-undirected-graph", "graph-valid-tree"],
  },
};

/* ====================================================================== */
/*  Registry                                                               */
/* ====================================================================== */
export const DATA_STRUCTURES: DataStructure[] = [
  dynamicArray,
  hashMap,
  linkedList,
  stack,
  queueDeque,
  heap,
  binaryTree,
  trie,
  graph,
  unionFind,
].map((ds) => ({ ...ds, visualId: DS_VISUAL[ds.id], operationSteps: OPERATIONS[ds.id] }));

export const DATA_STRUCTURE_BY_ID: Record<DataStructureId, DataStructure> = Object.fromEntries(
  DATA_STRUCTURES.map((ds) => [ds.id, ds]),
) as Record<DataStructureId, DataStructure>;

