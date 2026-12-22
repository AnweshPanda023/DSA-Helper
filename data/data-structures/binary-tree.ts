import type { DataStructure } from "../types";

export const binaryTree: DataStructure = {
  slug: "binary-tree",
  name: "Binary Tree & BST",
  tagline: "A hierarchy where each node has up to two children — and a BST keeps them ordered for O(log n) search.",
  mentalModel: {
    analogy:
      "A family tree or a company org chart where each person has at most two direct reports. A **binary search tree** is a game of 'higher or lower': at each node you compare and discard half of what's left, like opening a dictionary in the middle.",
    underTheHood:
      "Each node is an object with `val`, `left`, and `right` references (usually `None` for missing children). Nothing is stored contiguously; you navigate by following pointers. In a **BST**, everything in the left subtree is smaller than the node and everything in the right is larger. That invariant gives O(h) search/insert/delete, where h is the height: ~log n if balanced, but n if you insert sorted data into a plain BST (it degenerates into a linked list). **Inorder traversal of a BST visits values in sorted order.**",
    diagram: `        8
      /   \\
     3     10           BST rule:  left < node < right
    / \\      \\
   1   6      14         inorder -> 1 3 4 6 7 8 10 13 14
      / \\    /
     4   7  13`,
  },
  implementation: [
    {
      title: "TreeNode + Binary Search Tree",
      code: `class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val = val
        self.left = left
        self.right = right


class BST:
    def __init__(self):
        self.root: TreeNode | None = None

    def insert(self, val: int) -> None:                      # O(h)
        if self.root is None:
            self.root = TreeNode(val)
            return
        cur = self.root
        while True:
            if val < cur.val:
                if cur.left is None:
                    cur.left = TreeNode(val); return
                cur = cur.left
            else:                                            # duplicates go right in this version
                if cur.right is None:
                    cur.right = TreeNode(val); return
                cur = cur.right

    def search(self, val: int) -> bool:                      # O(h): discard half each step
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def delete(self, val: int) -> None:
        self.root = self._delete(self.root, val)

    def _delete(self, node: TreeNode | None, val: int) -> TreeNode | None:
        if node is None:
            return None
        if val < node.val:
            node.left = self._delete(node.left, val)
        elif val > node.val:
            node.right = self._delete(node.right, val)
        else:                                                # found it
            if node.left is None:                            # 0 or 1 child: splice it out
                return node.right
            if node.right is None:
                return node.left
            succ = node.right                                # 2 children: copy inorder successor...
            while succ.left:
                succ = succ.left
            node.val = succ.val
            node.right = self._delete(node.right, succ.val)  # ...then delete that successor
        return node`,
    },
    {
      title: "The four traversals",
      description: "Know these cold — most tree problems are one of them with a twist.",
      code: `from collections import deque

def inorder(n):                      # left, node, right  -> sorted order for a BST
    if n:
        yield from inorder(n.left)
        yield n.val
        yield from inorder(n.right)

def preorder(n):                     # node, left, right  -> copy/serialise a tree
    if n:
        yield n.val
        yield from preorder(n.left)
        yield from preorder(n.right)

def postorder(n):                    # left, right, node  -> children first (heights, deletes)
    if n:
        yield from postorder(n.left)
        yield from postorder(n.right)
        yield n.val

def level_order(root):               # BFS: one list per level
    out, q = [], deque([root] if root else [])
    while q:
        level = []
        for _ in range(len(q)):      # snapshot the level size BEFORE adding children
            n = q.popleft()
            level.append(n.val)
            if n.left:  q.append(n.left)
            if n.right: q.append(n.right)
        out.append(level)
    return out`,
    },
  ],
  stdlib: [
    {
      title: "No built-in tree — but bisect gives you a sorted-array 'BST'",
      description:
        "Python has no standard BST. For an ordered collection you can keep a sorted list and use `bisect` for O(log n) search (inserts are still O(n)). The third-party `sortedcontainers.SortedList` is the practical choice outside interviews.",
      code: `import bisect

nums = [1, 3, 4, 6, 8]
i = bisect.bisect_left(nums, 5)    # O(log n) -> insertion point 3
bisect.insort(nums, 5)             # O(n) insert, keeps list sorted
nums[bisect.bisect_left(nums, 6)] == 6   # membership check`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(log n)", worst: "O(n)", note: "BST by key; unbalanced worst case = linked list" },
    { operation: "Search", average: "O(log n)", worst: "O(n)", note: "unordered binary tree is always O(n)" },
    { operation: "Insert", average: "O(log n)", worst: "O(n)" },
    { operation: "Delete", average: "O(log n)", worst: "O(n)" },
  ],
  complexityNote:
    "Self-balancing trees (AVL, Red-Black) guarantee O(log n) worst case. Traversals are always O(n) time and O(h) stack space.",
  reachFor: [
    { keyword: "“root”, “left/right child”, “subtree”, “ancestor”", why: "it's a tree: recurse" },
    { keyword: "“depth”, “height”, “diameter”, “balanced”", why: "post-order DFS returning heights" },
    { keyword: "“level by level”, “right side view”, “zigzag”", why: "BFS with a queue" },
    { keyword: "“binary search tree”, “kth smallest”, “validate BST”", why: "inorder = sorted; pass (low, high) bounds" },
    { keyword: "“lowest common ancestor”", why: "split point where paths diverge" },
    { keyword: "“serialise / deserialise”, “construct from traversals”", why: "preorder + markers / index maps" },
  ],
  relatedProblems: ["invert-binary-tree", "maximum-depth-of-binary-tree", "validate-binary-search-tree", "binary-tree-level-order-traversal"],
};
