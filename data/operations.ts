import type { DataStructureId, OperationGuide, VisualId } from "@/types/dsa";

const op = (id: string, title: string, steps: string[], code: string): OperationGuide => ({ id, title, steps, code });

export const DS_VISUAL: Record<DataStructureId, VisualId> = {
  "dynamic-array": "array-vs-list",
  "hash-map": "hash-map",
  "linked-list": "array-vs-list",
  stack: "stack-lifo",
  "queue-deque": "queue-fifo",
  heap: "min-heap",
  "binary-tree": "binary-tree",
  trie: "trie",
  graph: "graph-repr",
  "union-find": "union-find",
};

export const OPERATIONS: Record<DataStructureId, OperationGuide[]> = {
  "dynamic-array": [
    op(
      "append",
      "Append a value",
      [
        "Look at the last used slot. If the block still has room, the next free index is exactly the current size.",
        "Write the new value into that slot.",
        "Increase the size by one. If the block was full, first copy everything into a block twice as long.",
      ],
      `def append(self, value):
    if self._size == self._capacity:          # Step 1: no free slot left
        self._resize(self._capacity * 2)
    self._data[self._size] = value            # Step 2: write at index size
    self._size += 1                           # Step 3: one more element`,
    ),
    op(
      "insert",
      "Insert in the middle",
      [
        "Make sure there is a free slot, growing the block if needed.",
        "Starting from the end, copy each value one slot to the right until the hole sits at the target index.",
        "Drop the new value into the hole and increase the size.",
      ],
      `def insert(self, i, value):
    if self._size == self._capacity:          # Step 1
        self._resize(self._capacity * 2)
    for j in range(self._size, i, -1):        # Step 2: shift right to left
        self._data[j] = self._data[j - 1]
    self._data[i] = value                     # Step 3
    self._size += 1`,
    ),
  ],
  "hash-map": [
    op(
      "put",
      "Store a key",
      [
        "Turn the key into a number with hash().",
        "Fold that number into a bucket index: hash % number of buckets.",
        "If the key is already in that bucket, replace its value. Otherwise append the pair.",
      ],
      `def put(self, key, value):
    h = hash(key)                             # Step 1
    i = h % len(self.buckets)                 # Step 2
    for pair in self.buckets[i]:
        if pair[0] == key:                    # Step 3: key already here
            pair[1] = value
            return
    self.buckets[i].append([key, value])      # Step 3: new key`,
    ),
    op(
      "get",
      "Look up a key",
      [
        "Hash the key the same way you did when storing it.",
        "Go straight to that one bucket.",
        "Scan only that short bucket. Return the value, or report that the key is missing.",
      ],
      `def get(self, key):
    i = hash(key) % len(self.buckets)         # Step 1 and Step 2
    for k, v in self.buckets[i]:              # Step 3: only this bucket
        if k == key:
            return v
    raise KeyError(key)`,
    ),
  ],
  "linked-list": [
    op(
      "insert",
      "Insert after a node",
      [
        "Create a new node that holds the value.",
        "Point the new node's next at whatever the current node was pointing to.",
        "Point the current node at the new node. The chain is whole again.",
      ],
      `def insert_after(node, value):
    fresh = ListNode(value)                   # Step 1
    fresh.next = node.next                    # Step 2: keep the rest of the chain
    node.next = fresh                         # Step 3: splice it in`,
    ),
    op(
      "delete",
      "Delete the next node",
      [
        "Stand on the node just before the one you want to remove.",
        "Remember the node being removed so you can return its value.",
        "Point the previous node at the removed node's next. The removed node is now unreachable.",
      ],
      `def delete_after(prev):
    victim = prev.next                        # Step 1 and Step 2
    if victim is None:
        return None
    prev.next = victim.next                   # Step 3: skip over it
    return victim.val`,
    ),
  ],
  stack: [
    op(
      "push",
      "Push",
      [
        "The only open end is the top.",
        "Place the new value on top of whatever is already there.",
      ],
      `def push(self, value):
    self.items.append(value)                  # Step 1 and Step 2: the end of the list is the top`,
    ),
    op(
      "pop",
      "Pop",
      [
        "If the stack is empty, there is nothing to take.",
        "Remove and return the value sitting on top. Everything below stays in the same order.",
      ],
      `def pop(self):
    if not self.items:                        # Step 1
        raise IndexError("pop from empty stack")
    return self.items.pop()                   # Step 2: last in, first out`,
    ),
  ],
  "queue-deque": [
    op(
      "enqueue",
      "Enqueue",
      [
        "New arrivals join at the back.",
        "Add the value there. People already waiting keep their place.",
      ],
      `def enqueue(self, value):
    self.items.append(value)                  # Step 1 and Step 2: back of the line`,
    ),
    op(
      "dequeue",
      "Dequeue",
      [
        "If nobody is waiting, stop.",
        "Remove the value at the front. Everyone else moves one step forward.",
      ],
      `from collections import deque

def dequeue(self):
    if not self.items:                        # Step 1
        raise IndexError("dequeue from empty queue")
    return self.items.popleft()               # Step 2: O(1) with a deque, O(n) with a list`,
    ),
  ],
  heap: [
    op(
      "push",
      "Bubble up (insert)",
      [
        "Put the new value in the next free array slot, which is the next hole in the tree.",
        "While it is smaller than its parent, swap it upward.",
        "Stop at the root, or when the parent is already smaller or equal.",
      ],
      `def push(self, value):
    self.a.append(value)                      # Step 1
    i = len(self.a) - 1
    while i > 0:                              # Step 2
        parent = (i - 1) // 2
        if self.a[parent] <= self.a[i]:
            break                             # Step 3
        self.a[parent], self.a[i] = self.a[i], self.a[parent]
        i = parent`,
    ),
    op(
      "pop",
      "Bubble down (pop min)",
      [
        "The smallest value is the root. Save it as the answer.",
        "Move the last value into the root and shrink the array.",
        "While that value is bigger than its smaller child, swap it downward.",
      ],
      `def pop(self):
    best = self.a[0]                          # Step 1
    last = self.a.pop()
    if self.a:
        self.a[0] = last                      # Step 2
        i, n = 0, len(self.a)
        while True:                           # Step 3
            small = i
            for child in (2 * i + 1, 2 * i + 2):
                if child < n and self.a[child] < self.a[small]:
                    small = child
            if small == i:
                break
            self.a[i], self.a[small] = self.a[small], self.a[i]
            i = small
    return best`,
    ),
  ],
  "binary-tree": [
    op(
      "inorder",
      "In-order walk",
      [
        "If there is no node, stop.",
        "Walk the left subtree first.",
        "Visit this node, then walk the right subtree. In a BST this prints values in sorted order.",
      ],
      `def inorder(node, out):
    if node is None:                          # Step 1
        return
    inorder(node.left, out)                   # Step 2
    out.append(node.val)                      # Step 3
    inorder(node.right, out)`,
    ),
    op(
      "search",
      "Search a BST",
      [
        "Start at the root.",
        "If the target equals this node, you found it.",
        "If the target is smaller, go left. If it is bigger, go right. A missing child means the value is absent.",
      ],
      `def search(node, target):
    while node:                               # Step 1
        if target == node.val:                # Step 2
            return node
        node = node.left if target < node.val else node.right  # Step 3
    return None`,
    ),
  ],
  trie: [
    op(
      "insert",
      "Insert a word",
      [
        "Start at the root.",
        "For each letter, follow the matching child, or create that child if it is missing.",
        "After the last letter, mark this node as the end of a word.",
      ],
      `def insert(self, word):
    node = self.root                          # Step 1
    for ch in word:                           # Step 2
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.end = True                           # Step 3`,
    ),
    op(
      "search",
      "Search a word",
      [
        "Start at the root.",
        "For each letter, follow the child. If a letter has no child, the word is absent.",
        "The word exists only if the final node is marked as an end.",
      ],
      `def search(self, word):
    node = self.root                          # Step 1
    for ch in word:                           # Step 2
        if ch not in node.children:
            return False
        node = node.children[ch]
    return node.end                           # Step 3: prefix alone is not a word`,
    ),
  ],
  graph: [
    op(
      "bfs",
      "Breadth-first search",
      [
        "Put the start node in a queue and mark it visited.",
        "Take the front node. Every unvisited neighbour joins the back of the queue and is marked immediately.",
        "Repeat until the queue is empty. Nodes come out in order of distance from the start.",
      ],
      `from collections import deque

def bfs(adj, start):
    seen = {start}
    q = deque([start])                        # Step 1
    order = []
    while q:
        node = q.popleft()                    # Step 2
        order.append(node)
        for nxt in adj[node]:
            if nxt not in seen:
                seen.add(nxt)                 # mark when enqueued
                q.append(nxt)
    return order                              # Step 3`,
    ),
    op(
      "dfs",
      "Depth-first search",
      [
        "Mark the current node visited and record it.",
        "For each neighbour that is not visited, dive into that neighbour before looking at the next one.",
        "When a node has no unvisited neighbour, back up and continue.",
      ],
      `def dfs(adj, node, seen, order):
    seen.add(node)                            # Step 1
    order.append(node)
    for nxt in adj[node]:                     # Step 2
        if nxt not in seen:
            dfs(adj, nxt, seen, order)
    # Step 3: the call returns, which is the back-up`,
    ),
  ],
  "union-find": [
    op(
      "find",
      "Find the root",
      [
        "Start at the element.",
        "While it is not its own parent, follow the parent pointer.",
        "The node that points to itself is the root of the group. Optionally point everyone on the path straight at that root.",
      ],
      `def find(self, x):
    while self.parent[x] != x:                # Step 1 and Step 2
        self.parent[x] = self.parent[self.parent[x]]  # Step 3: path halving
        x = self.parent[x]
    return x`,
    ),
    op(
      "union",
      "Union two groups",
      [
        "Find the root of each element.",
        "If the roots are the same, they are already in one group.",
        "Otherwise hang one root under the other. The two groups are now one.",
      ],
      `def union(self, a, b):
    ra, rb = self.find(a), self.find(b)       # Step 1
    if ra == rb:                              # Step 2
        return False
    self.parent[rb] = ra                      # Step 3
    return True`,
    ),
  ],
};
