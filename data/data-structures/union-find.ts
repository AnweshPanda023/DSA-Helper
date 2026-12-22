import type { DataStructure } from "../types";

export const unionFind: DataStructure = {
  slug: "union-find",
  name: "Union-Find (Disjoint Set)",
  tagline: "Track which items belong to the same group — and merge groups — in near-constant time.",
  mentalModel: {
    analogy:
      "Friend groups at a party. Each group has a 'spokesperson'. To check whether two people are in the same group, ask each for their spokesperson and compare. To merge two groups, make one spokesperson report to the other. After enough merges, everyone just points (almost) directly at the top spokesperson.",
    underTheHood:
      "An array `parent[i]` stores each element's parent; a root has `parent[i] == i`. **find(x)** follows parents up to the root. Two optimisations make it effectively O(1): **path compression** (while climbing, repoint every visited node straight to the root) and **union by rank/size** (attach the shorter/smaller tree under the taller/larger one, so trees stay shallow). Together the amortised cost per operation is O(α(n)) — the inverse Ackermann function, which is < 5 for any realistic n.",
    diagram: `Initially:  0   1   2   3   4        parent = [0,1,2,3,4]

union(0,1); union(2,3); union(1,3):

       0                              parent = [0,0,0,2,4]
      /|\\                             (after path compression 3 -> 0 too)
     1 2 3        4
                                     find(3) -> 0,  find(4) -> 4
                                     connected(1,3)? same root -> True`,
  },
  implementation: [
    {
      title: "UnionFind with path compression + union by size",
      code: `class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))           # everyone starts as their own group
        self.size = [1] * n                    # size of the tree rooted at i
        self.components = n                    # number of separate groups

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # path compression ("halving"): skip a level as we climb
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        """Merge the groups of a and b. Returns False if they were already connected."""
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False                       # already same group -> this edge would form a cycle
        if self.size[ra] < self.size[rb]:      # attach the smaller tree under the larger
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)`,
    },
    {
      title: "Using it: redundant connection / is this a tree?",
      description:
        "An edge whose endpoints are already connected closes a cycle. A graph with n nodes is a tree iff it has n − 1 edges and no `union` ever returns False.",
      code: `def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    uf = UnionFind(len(edges) + 1)             # nodes are 1-indexed -> allocate n + 1
    for a, b in edges:
        if not uf.union(a, b):                 # a and b were already connected
            return [a, b]                      # this edge creates the cycle
    return []`,
    },
  ],
  stdlib: [
    {
      title: "No stdlib equivalent",
      description:
        "Python doesn't ship a disjoint-set structure — write the ~15 lines above (this is expected in interviews). For plain connected-component *counting* on a static graph, BFS/DFS with a `visited` set is the simpler alternative; reach for Union-Find when edges arrive incrementally or you must answer repeated 'are these connected?' queries.",
      code: `# Quick, compact variant often used in contests (no ranks, path halving only)
parent = list(range(n))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
def union(a, b):
    parent[find(a)] = find(b)`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(α(n))", worst: "O(log n)", note: "find(x) — α is the inverse Ackermann function (≈ constant)" },
    { operation: "Search", average: "O(α(n))", worst: "O(log n)", note: "connected(a, b) = two finds" },
    { operation: "Insert", average: "O(α(n))", worst: "O(log n)", note: "union(a, b)" },
    { operation: "Delete", average: "—", worst: "—", note: "unsupported: Union-Find can merge groups but not split them" },
  ],
  complexityNote: "Without any optimisation the worst case degrades to O(n) per operation; both tricks together give O(α(n)).",
  reachFor: [
    { keyword: "“number of connected components” with edges arriving over time", why: "decrement a counter per successful union" },
    { keyword: "“redundant connection”, “detect a cycle in an undirected graph”", why: "union returns False" },
    { keyword: "“is it a valid tree?”", why: "n−1 edges + no cycle" },
    { keyword: "“group accounts / merge sets that share an item”", why: "union by shared key" },
    { keyword: "“minimum spanning tree (Kruskal)”", why: "sort edges, union if not connected" },
    { keyword: "“can A reach B?” repeated many times (no deletions)", why: "near-O(1) connected()" },
  ],
  relatedProblems: ["redundant-connection", "number-of-connected-components-in-an-undirected-graph", "graph-valid-tree", "min-cost-to-connect-all-points"],
};
