import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const invertTree: ProblemContent = {
  statement:
    "Given the root of a binary tree, invert it (mirror it left-to-right) by swapping the left and right children of every node, then return the root.",
  examples: [
    { input: "root = [4, 2, 7, 1, 3, 6, 9]", output: "[4, 7, 2, 9, 6, 3, 1]" },
    { input: "root = [2, 1, 3]", output: "[2, 3, 1]" },
    { input: "root = []", output: "[]" },
  ],
  patternName: "Tree DFS — local step + trust the recursion",

  patternId: "tree-dfs",
  mnemonic: "Invert Tree = “Swap the kids, then tell the kids to do the same” → Tree DFS",
  walkthrough: {
    sampleInput: "root = [4, 2, 7]",
    steps: [
      "Read every level into a list.",
      "Reverse each level's list.",
      "Build a brand-new tree from the reversed lists, handling missing children."
    ],
    visual: `    4              4
   / \\    ->      / \\
  2   7          7   2

copy levels -> reverse -> rebuild  (extra copy of everything)`,
    bottleneck: "Copying and rebuilding the whole tree when only pointers need to change",
    complexity: "O(n) extra space",
  },

  hints: [
    {
      level: "Nudge",
      text: "Ignore the whole tree. Look at a *single* node. What does 'inverted' mean for just that node and its two children?",
    },
    {
      level: "Approach",
      text: "Swap the node's `left` and `right` pointers, then recursively invert the left subtree and the right subtree. You never need to think about more than one node at a time.",
    },
    {
      level: "Edge Case",
      text: "An empty tree (`None`) is the base case and must return `None`. A leaf is fine too: swapping two `None` children is a harmless no-op.",
    },
  ],

  intuition: {
    bruteForce:
      "Record every node's depth and horizontal position, compute the mirrored positions, and rebuild the tree from scratch. It works, but it's heavy and error-prone.",
    whyItFails:
      "Tracking global coordinates is unnecessary work. A mirror image is not a global property — it's the same tiny operation repeated at every node.",
    aha: "A mirrored tree is just **'swap the children' applied at every node**. If you trust `invert(child)` to work, the only thing left for the current node is its own swap.",
    mentalShift:
      "Think about one node and *trust the recursion* for the rest. This 'do my tiny job, delegate subtrees' mindset solves most tree problems (depth, same tree, diameter, …).",
  },

  pseudocode: [
    "If there is no node, there is nothing to do.",
    "Swap the node's left and right children.",
    "Apply the same rule to the left child.",
    "Apply the same rule to the right child.",
    "Hand back the node.",
  ],

  solution: {
    code: `def invert_tree(root: TreeNode | None) -> TreeNode | None:
    if not root:                                   # [1]
        return None
    root.left, root.right = root.right, root.left  # [2] swap in one statement
    invert_tree(root.left)                         # [3]
    invert_tree(root.right)                        # [4]
    return root                                    # [5]`,
    time: {
      value: "O(n)",
      explanation: "Every node is visited exactly once and does O(1) work.",
    },
    space: {
      value: "O(h)",
      explanation:
        "Recursion stack equals the tree height h: O(log n) if balanced, O(n) if the tree is a straight line.",
    },
    alternatives: [
      {
        title: "Iterative BFS (no recursion-depth risk)",
        note: "Same idea — visit every node and swap its children — but the queue replaces the call stack. Use this when the tree could be very deep.",
        code: `from collections import deque

def invert_tree_iterative(root: TreeNode | None) -> TreeNode | None:
    if root is None:
        return None
    queue = deque([root])
    while queue:
        node = queue.popleft()
        node.left, node.right = node.right, node.left   # the one local step
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return root`,
      },
    ],
  },

  pitfalls: [
    {
      title: "Swapping with two plain assignments",
      description:
        "`node.left = node.right` followed by `node.right = node.left` makes both pointers equal to the *old right* child — the original left subtree is lost.",
      buggy: `root.left = root.right
root.right = root.left     # both now point to the old right child!`,
      fixed: `root.left, root.right = root.right, root.left`,
    },
    {
      title: "Forgetting the `None` base case",
      description:
        "Recursing into a leaf's children passes `None` into the function. Without `if root is None: return None` you get `AttributeError: 'NoneType' object has no attribute 'left'`.",
    },
    {
      title: "Only swapping at the root",
      description:
        "Swapping the top two children yields a tree whose *subtrees are still un-inverted*. The swap has to happen at **every** node — that's what the recursive calls are for.",
    },
  ],

  connections: [
    {
      slug: "maximum-depth-of-binary-tree",
      sameTemplate: "`f(node)` = combine `f(node.left)` and `f(node.right)`.",
      whatChanged:
        "Instead of swapping children you return a value: `1 + max(depth(left), depth(right))`, with `0` for an empty tree.",
    },
    {
      slug: "same-tree",
      sameTemplate: "Recurse on both subtrees with the same base case.",
      whatChanged:
        "You walk **two trees in lockstep** and return a boolean (`values equal and both subtrees equal`). Compare `p.left` with `q.right` and it becomes Symmetric Tree.",
    },
    {
      slug: "diameter-of-binary-tree",
      sameTemplate: "Post-order DFS that returns something about each subtree.",
      whatChanged:
        "Each call returns the node's *height*, but also updates a global `best` with `left_height + right_height` — the answer is a side effect, not the return value.",
    },
  ],

  recall: {
    patternName: "Tree DFS (recursion: do the local step, trust the subtrees)",
    timeComplexity: "O(n) time, O(h) space",
    keyTrick:
      "Mirror = swap left/right at every node. Use tuple assignment to swap the recursive results without losing a pointer.",
  },
};

export const trees: Problem[] = [
  p(226, "Invert Binary Tree", "E", "trees", invertTree),
  p(104, "Maximum Depth of Binary Tree", "E", "trees"),
  p(543, "Diameter of Binary Tree", "E", "trees"),
  p(110, "Balanced Binary Tree", "E", "trees"),
  p(100, "Same Tree", "E", "trees"),
  p(572, "Subtree of Another Tree", "E", "trees"),
  p(235, "Lowest Common Ancestor of a Binary Search Tree", "M", "trees"),
  p(102, "Binary Tree Level Order Traversal", "M", "trees"),
  p(199, "Binary Tree Right Side View", "M", "trees"),
  p(1448, "Count Good Nodes in Binary Tree", "M", "trees"),
  p(98, "Validate Binary Search Tree", "M", "trees"),
  p(230, "Kth Smallest Element in a BST", "M", "trees"),
  p(105, "Construct Binary Tree from Preorder and Inorder Traversal", "M", "trees"),
  p(124, "Binary Tree Maximum Path Sum", "H", "trees"),
  p(297, "Serialize and Deserialize Binary Tree", "H", "trees"),
];
