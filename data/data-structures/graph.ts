import type { DataStructure } from "../types";

export const graph: DataStructure = {
  slug: "graph",
  name: "Graph",
  tagline: "Nodes plus connections — the universal model for networks, maps, grids and dependencies.",
  mentalModel: {
    analogy:
      "A social network or subway map. People/stations are **nodes (vertices)**, friendships/tracks are **edges**. Questions sound like 'can I get from A to B?', 'how many separate friend groups exist?', or 'what's the fewest hops?'.",
    underTheHood:
      "Two classic memory layouts. An **adjacency list** keeps, for each node, a list of its neighbours (a dict of lists): O(V + E) memory and fast neighbour iteration — the default for sparse graphs and interviews. An **adjacency matrix** is a V×V table where `m[u][v]` says whether the edge exists: O(V²) memory, O(1) edge check, great for dense graphs. A 2-D grid is an implicit graph: the 'neighbours' of (r, c) are computed from the four directions instead of being stored.\n\n**BFS** (queue) explores in rings of distance → shortest path in unweighted graphs. **DFS** (stack/recursion) dives deep → connectivity, cycle detection, topological order. Always track `visited`, otherwise cycles loop forever.",
    diagram: `Edges: 0-1, 0-2, 1-3, 2-3, 3-4

 0 --- 1                adjacency list
 |     |                0: [1, 2]
 2 --- 3 --- 4          1: [0, 3]
                        2: [0, 3]
                        3: [1, 2, 4]
                        4: [3]`,
  },
  implementation: [
    {
      title: "Graph class (adjacency list) with BFS & DFS",
      code: `from collections import defaultdict, deque


class Graph:
    def __init__(self, directed: bool = False):
        self.adj: dict[int, list[int]] = defaultdict(list)
        self.directed = directed

    def add_edge(self, u: int, v: int) -> None:
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)              # undirected = edge goes both ways
        else:
            self.adj[v]                        # touch v so isolated sinks still appear as nodes

    def bfs(self, start: int) -> list[int]:
        """Visit order by distance from start; also yields shortest hop counts."""
        seen = {start}                         # mark on ENQUEUE to avoid duplicates in the queue
        order, queue = [], deque([start])
        while queue:
            u = queue.popleft()
            order.append(u)
            for v in self.adj[u]:
                if v not in seen:
                    seen.add(v)
                    queue.append(v)
        return order

    def dfs(self, start: int) -> list[int]:
        seen: set[int] = set()
        order: list[int] = []

        def visit(u: int) -> None:
            seen.add(u)
            order.append(u)
            for v in self.adj[u]:
                if v not in seen:
                    visit(v)

        visit(start)
        return order

    def connected_components(self) -> int:
        seen: set[int] = set()
        count = 0
        for node in list(self.adj):
            if node not in seen:
                count += 1                     # new component discovered...
                stack = [node]
                seen.add(node)
                while stack:                   # ...consume it entirely (iterative DFS)
                    u = stack.pop()
                    for v in self.adj[u]:
                        if v not in seen:
                            seen.add(v)
                            stack.append(v)
        return count`,
    },
    {
      title: "Topological sort (Kahn's algorithm) — dependencies",
      description: "Course Schedule: process nodes with no remaining prerequisites; if you can't process all of them there's a cycle.",
      code: `def topo_order(n: int, edges: list[tuple[int, int]]) -> list[int]:
    """edges are (before, after). Returns [] if a cycle exists."""
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1

    queue = deque(i for i in range(n) if indeg[i] == 0)   # nothing blocks these
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:                  # all prerequisites done
                queue.append(v)
    return order if len(order) == n else []     # fewer than n -> cycle`,
    },
  ],
  stdlib: [
    {
      title: "defaultdict(list) + deque is the whole toolbox",
      code: `from collections import defaultdict, deque

adj = defaultdict(list)
for u, v in [(0, 1), (0, 2), (1, 3)]:
    adj[u].append(v)
    adj[v].append(u)

# Grid as an implicit graph: neighbours are computed, not stored
DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))
def neighbours(r, c, rows, cols):
    for dr, dc in DIRS:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols:
            yield nr, nc

# Weighted shortest path (Dijkstra) -> use heapq with (dist, node)
import heapq`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(V)", note: "neighbour list of a node (adjacency list)" },
    { operation: "Search", average: "O(V + E)", worst: "O(V + E)", note: "BFS/DFS to find a node/path" },
    { operation: "Insert", average: "O(1)", worst: "O(1)", note: "add node / edge in an adjacency list" },
    { operation: "Delete", average: "O(deg)", worst: "O(V + E)", note: "removing a node touches all of its edges" },
  ],
  complexityNote:
    "Adjacency matrix: edge check O(1), but O(V²) space and O(V) neighbour iteration. BFS/DFS are O(V + E) on lists.",
  reachFor: [
    { keyword: "“connected”, “islands”, “components”, “groups”", why: "DFS/BFS or Union-Find" },
    { keyword: "“shortest path / minimum steps / fewest moves” (unweighted)", why: "BFS" },
    { keyword: "“prerequisites”, “dependencies”, “order of tasks”", why: "topological sort (directed)" },
    { keyword: "“cycle”, “is it a valid tree?”", why: "DFS with parent tracking / Union-Find" },
    { keyword: "“grid”, “matrix of cells with 4 directions”", why: "implicit graph" },
    { keyword: "“cheapest / weighted / network delay”", why: "Dijkstra with a heap" },
    { keyword: "“clone / copy a graph”", why: "DFS + map old node → new node" },
  ],
  relatedProblems: ["number-of-islands", "clone-graph", "course-schedule", "word-ladder"],
};
