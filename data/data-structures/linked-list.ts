import type { DataStructure } from "../types";

export const linkedList: DataStructure = {
  slug: "linked-list",
  name: "Linked List",
  tagline: "A chain of nodes: cheap insert/delete when you hold the node, slow to reach the k-th item.",
  mentalModel: {
    analogy:
      "A scavenger hunt. Each clue (node) holds a prize (value) and tells you where the next clue is hidden. You can't jump to clue #7 — you must follow clues 1 through 6. But inserting a new clue mid-hunt only means rewriting one note.",
    underTheHood:
      "Each node is a separate object somewhere on the heap holding `val` and a reference `next` (and `prev` for doubly-linked lists). Nodes aren't contiguous in memory, so there's no index arithmetic — reaching position k means following k pointers. Inserting or removing a node is just re-pointing one or two references, with no shifting of other elements. That makes it O(1) *if you already hold the previous node*.",
    diagram: `head
 |
 v
[ 3 | * ]--->[ 7 | * ]--->[ 1 | * ]--->[ 9 | None ]
  val next     val next     val next     val next

insert 5 after 7:   7.next = Node(5, next=7.next)`,
  },
  implementation: [
    {
      title: "Singly linked list",
      description:
        "Note the **dummy head** trick in `remove`: it removes the special case of deleting the first node.",
      code: `class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None):
        self.val = val
        self.next = next


class LinkedList:
    def __init__(self):
        self.head: ListNode | None = None
        self.size = 0

    def push_front(self, val: int) -> None:                # O(1)
        self.head = ListNode(val, self.head)
        self.size += 1

    def push_back(self, val: int) -> None:                 # O(n) without a tail pointer
        node = ListNode(val)
        if self.head is None:
            self.head = node
        else:
            cur = self.head
            while cur.next:
                cur = cur.next
            cur.next = node
        self.size += 1

    def find(self, val: int) -> ListNode | None:           # O(n)
        cur = self.head
        while cur and cur.val != val:
            cur = cur.next
        return cur

    def remove(self, val: int) -> bool:                    # O(n) to find, O(1) to unlink
        dummy = ListNode(next=self.head)                   # dummy head: no special case for deleting the head
        prev, cur = dummy, self.head
        while cur:
            if cur.val == val:
                prev.next = cur.next                       # skip over cur
                self.head = dummy.next
                self.size -= 1
                return True
            prev, cur = cur, cur.next
        return False

    def reverse(self) -> None:                             # O(n) time, O(1) space
        prev, cur = None, self.head
        while cur:
            nxt = cur.next                                 # SAVE next before overwriting it
            cur.next = prev                                # flip the arrow
            prev, cur = cur, nxt
        self.head = prev

    def __iter__(self):
        cur = self.head
        while cur:
            yield cur.val
            cur = cur.next`,
    },
    {
      title: "Fast & slow pointers (cycle + middle)",
      description: "Floyd's tortoise and hare — the key technique for linked-list interview problems.",
      code: `def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:          # guard BOTH: fast jumps two nodes
        slow = slow.next
        fast = fast.next.next
        if slow is fast:               # they can only meet inside a cycle
            return True
    return False


def middle(head: ListNode | None) -> ListNode | None:
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow                        # fast moved 2x as far -> slow is at the midpoint`,
    },
  ],
  stdlib: [
    {
      title: "There is no built-in singly linked list",
      description:
        "Python's `list` is a dynamic array, not a linked list. The closest stdlib equivalent is `collections.deque`, a doubly-linked list of fixed-size blocks, giving O(1) at both ends.",
      code: `from collections import deque

d = deque([1, 2, 3])
d.appendleft(0)       # O(1)  -> deque([0, 1, 2, 3])
d.append(4)           # O(1)
d.popleft()           # O(1)
d.rotate(1)           # cheap rotation

# For interviews you almost always write your own ListNode class (see above).`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(n)", worst: "O(n)", note: "k-th element needs k hops" },
    { operation: "Search", average: "O(n)", worst: "O(n)" },
    { operation: "Insert", average: "O(1)", worst: "O(n)", note: "O(1) at head or when you hold the previous node; O(n) to find the position" },
    { operation: "Delete", average: "O(1)", worst: "O(n)", note: "O(1) once you hold the previous node" },
  ],
  complexityNote: "Arrays win on access and cache locality; linked lists win on constant-time splicing.",
  reachFor: [
    { keyword: "“reverse”, “reorder”, “rotate” a list in place", why: "pointer rewiring, O(1) space" },
    { keyword: "“cycle”, “loop detected”, “duplicate number as pointers”", why: "fast & slow pointers" },
    { keyword: "“middle node”, “k-th from the end”", why: "fast/slow or two pointers with a gap" },
    { keyword: "“merge two sorted lists”", why: "dummy head + tail pointer" },
    { keyword: "“LRU cache”", why: "doubly linked list + hash map" },
    { keyword: "“insert/delete in O(1) given a node”", why: "no shifting needed" },
  ],
  relatedProblems: ["reverse-linked-list", "linked-list-cycle", "merge-two-sorted-lists", "lru-cache"],
};
