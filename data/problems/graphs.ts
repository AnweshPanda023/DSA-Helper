import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const numberOfIslands: ProblemContent = {
  statement:
    "You're given a 2-D grid of the *characters* '1' (land) and '0' (water). An island is a group of '1's connected horizontally or vertically. Return how many islands the grid contains.",
  examples: [
    {
      input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
      output: "2",
    },
    {
      input: 'grid = [["1","0","1"],["0","1","0"],["1","0","1"]]',
      output: "5",
      note: "Diagonals do not connect.",
    },
  ],
  patternName: "Grid flood fill (BFS/DFS) — count connected components",

  patternId: "grid-traversal",
  mnemonic: "Islands = “Find land, count it, sink it” → Grid Flood Fill",
  walkthrough: {
    sampleInput: "grid = [[\"1\",\"1\"],[\"0\",\"1\"]]",
    steps: [
      "From cell (0,0), explore all connected land and note the set of cells.",
      "From cell (0,1), explore the same land again.",
      "From cell (1,1), explore it a third time, then throw away duplicate sets."
    ],
    visual: `1 1      search from (0,0) -> {3 cells}
0 1      search from (0,1) -> {same 3}
         search from (1,1) -> {same 3}`,
    bottleneck: "The same island is re-explored once for every cell it contains",
    complexity: "O((R·C)²)",
  },

  hints: [
    {
      level: "Nudge",
      text: "Pretend each '1' cell is a node connected to its 4 neighbours. In graph language, what are you being asked to count?",
    },
    {
      level: "Approach",
      text: "Scan every cell. The first time you meet a '1', that's a brand-new island: increment the counter and flood-fill (BFS/DFS) outward, marking every connected land cell as visited so it can never be counted again.",
    },
    {
      level: "Edge Case",
      text: "Check bounds *before* indexing (Python's negative indices silently wrap around!), mark cells visited when you *enqueue* them, remember the cells are strings, and note that a 300×300 all-land grid would overflow Python's recursion limit with naive DFS.",
    },
  ],

  intuition: {
    bruteForce:
      "For every land cell, compare it against every other land cell to decide whether they're connected, or count cells with 'no land to the left/above'. The first is O(n²) with messy bookkeeping; the second is simply wrong for U- or L-shaped islands.",
    whyItFails:
      "Connectivity is *transitive and global*: two cells can be in the same island via a long winding path. Local checks can't see that, and pairwise checks are far too slow.",
    aha: "Every island has exactly one **first cell you meet** in a row-by-row scan. When you find it, walk the whole island and **erase it** — then it's impossible to count it twice.",
    mentalShift:
      "Reframe 'count islands' as 'count connected components'. The outer double loop *discovers* components; the BFS/DFS *consumes* them.",
  },

  pseudocode: [
    "Start the island count at zero.",
    "Scan every cell, row by row.",
    "When you meet land, it is a new island: add one to the count.",
    "Flood outward from that cell using a queue, turning it to water.",
    "Push each in-bounds land neighbour and sink it immediately.",
    "After the scan, the count is the answer.",
  ],

  solution: {
    code: `from collections import deque

def num_islands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0                                  # [1]

    for r in range(rows):                        # [2]
        for c in range(cols):
            if grid[r][c] != "1":                # cells are strings
                continue
            islands += 1                         # [3]
            grid[r][c] = "0"
            queue = deque([(r, c)])              # [4]
            while queue:
                cr, cc = queue.popleft()
                for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                        grid[nr][nc] = "0"       # [5] mark on enqueue
                        queue.append((nr, nc))

    return islands                               # [6]`,
    time: {
      value: "O(R · C)",
      explanation:
        "Each cell is scanned once by the outer loops and enqueued at most once by the flood fill.",
    },
    space: {
      value: "O(min(R, C))",
      explanation:
        "The BFS frontier never exceeds the grid's diagonal-ish width. (Use a separate `visited` set instead of mutating the grid and it becomes O(R · C).)",
    },
    alternatives: [
      {
        title: "Recursive DFS (shorter, but watch recursion depth)",
        note: "Very readable, but a 300×300 grid of all land recurses ~90,000 deep and crashes Python's default limit (1000). Raise it with `sys.setrecursionlimit` or prefer the BFS above / an explicit stack.",
        code: `def num_islands_dfs(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return                     # out of bounds, water, or already visited
        grid[r][c] = "0"               # sink it
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)

    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                dfs(r, c)
    return islands`,
      },
    ],
  },

  pitfalls: [
    {
      title: "Marking visited when popping instead of when pushing",
      description:
        "If you only mark a cell after popping it, the same cell can be enqueued by several neighbours before it's processed. The queue blows up and you can get TLE.",
      buggy: `cr, cc = queue.popleft()
grid[cr][cc] = "0"          # too late: neighbours may already have queued it`,
      fixed: `grid[nr][nc] = "0"          # mark the moment you append
queue.append((nr, nc))`,
    },
    {
      title: "Comparing to the integer 1",
      description:
        "LeetCode's grid contains the *strings* \"1\" and \"0\". `grid[r][c] == 1` is never true, so the answer is always 0.",
    },
    {
      title: "Negative-index wrap-around / wrong check order",
      description:
        "`grid[-1][c]` is a valid Python access (the last row), so an unchecked `r - 1` silently reads the wrong cell instead of raising an error. Always test `0 <= nr < rows` and `0 <= nc < cols` *before* indexing.",
    },
  ],

  connections: [
    {
      slug: "max-area-of-island",
      sameTemplate: "Identical scan + flood fill over land cells.",
      whatChanged:
        "The flood fill *returns the size* of the component it consumed (count cells) and you keep the maximum instead of counting components.",
    },
    {
      slug: "surrounded-regions",
      sameTemplate: "Flood fill on a grid with bounds checks and visited marking.",
      whatChanged:
        "Think in reverse: start the fill only from **border** 'O's to mark the safe ones, then flip everything else. The starting cells are chosen differently.",
    },
    {
      slug: "rotting-oranges",
      sameTemplate: "BFS on a grid with 4-direction neighbours.",
      whatChanged:
        "**Multi-source BFS**: seed the queue with *all* rotten oranges at once and process level by level — the number of levels is the answer (minutes).",
    },
  ],

  recall: {
    patternName: "Grid flood fill (BFS/DFS) — connected components",
    timeComplexity: "O(R·C) time, O(min(R, C)) space (BFS frontier)",
    keyTrick:
      "The first '1' you meet in a scan starts a new island — count it, then flood-fill and sink the whole island so it can't be counted again.",
  },
};

const courseSchedule: ProblemContent = {
  statement:
    "There are `numCourses` courses labelled from 0. A pair `[a, b]` means you must take course `b` before course `a`. Return whether you can finish every course.",
  examples: [
    { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true", note: "Take 0, then 1." },
    { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "false", note: "Each needs the other." },
  ],
  patternName: "Adjacency list + Topological Sort (Kahn's BFS)",
  patternId: "topological-sort",
  mnemonic: "Course Schedule = “Take what has no blockers, then unblock others” → Topo Sort",
  walkthrough: {
    sampleInput: "numCourses = 4, prerequisites = [[1,0],[2,1],[3,2]]",
    steps: [
      "For each course, follow its prerequisite chain looking for a repeat.",
      "Course 3 walks 2, 1, 0. Course 2 walks 1, 0 again.",
      "Every chain is re-walked from each starting course.",
    ],
    visual: "3 -> 2 -> 1 -> 0\n     2 -> 1 -> 0     walked again\n          1 -> 0     and again",
    bottleneck: "The same prerequisite chains are re-explored from every course",
    complexity: "O(V·(V+E)) or worse",
  },
  hints: [
    { level: "Nudge", text: "Draw courses as dots and prerequisites as arrows. What shape would make finishing impossible?" },
    {
      level: "Approach",
      text: "A cycle makes it impossible. Count each course's unmet prerequisites, queue those at zero, and unblock neighbours as you take them.",
    },
    {
      level: "Edge Case",
      text: "Courses with no pairs at all still count. A self-loop `[0,0]` is a cycle. Point the edge from `b` to `a`.",
    },
  ],
  intuition: {
    bruteForce: "Run a fresh cycle search from every course with no memory of earlier results.",
    whyItFails: "Shared chains are explored again and again, and naive recursion can loop forever.",
    aha: "If you can keep taking courses with zero unmet prerequisites until none remain, there is no cycle.",
    mentalShift: "Stop hunting for the cycle. Peel off everything that is safe and see if anything is left.",
  },
  pseudocode: [
    "For each course, list the courses it unlocks and count how many it still needs.",
    "Put every course that needs nothing into a queue.",
    "Take a course from the queue and count it as finished.",
    "For each course it unlocks, lower the need by one.",
    "When a need reaches zero, queue that course.",
    "Succeed only if the finished count equals the total.",
  ],
  solution: {
    code: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    adj = [[] for _ in range(num_courses)]      # [1] adjacency list
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        adj[pre].append(course)                 # edge: pre -> course
        indegree[course] += 1

    queue = deque(c for c in range(num_courses) if indegree[c] == 0)   # [2]
    finished = 0

    while queue:
        node = queue.popleft()                  # [3]
        finished += 1
        for nxt in adj[node]:
            indegree[nxt] -= 1                  # [4]
            if indegree[nxt] == 0:
                queue.append(nxt)               # [5]

    return finished == num_courses              # [6] leftovers form a cycle`,
    time: { value: "O(V + E)", explanation: "Each course is queued once and each edge is relaxed once." },
    space: { value: "O(V + E)", explanation: "The adjacency list, indegree array and queue." },
  },
  pitfalls: [
    {
      title: "Reversing the edge direction",
      description: "`[a, b]` means b comes first, so the arrow is b → a and `a` gains the indegree.",
      buggy: `adj[course].append(pre)
indegree[course] += 1`,
      fixed: `adj[pre].append(course)
indegree[course] += 1`,
    },
    {
      title: "Only adding courses that appear in pairs",
      description: "Isolated courses must still be queued, or the finished count falls short and you return False.",
    },
  ],
  connections: [
    { slug: "course-schedule-ii", sameTemplate: "Identical Kahn's algorithm.", whatChanged: "Return the order in which courses were popped." },
    { slug: "alien-dictionary", sameTemplate: "Topological sort over dependencies.", whatChanged: "First derive the edges by comparing adjacent words." },
  ],
  recall: {
    patternName: "Topological sort (Kahn's BFS)",
    timeComplexity: "O(V + E) time, O(V + E) space",
    keyTrick: "Queue zero-indegree courses; if you can't process them all, there is a cycle.",
  },
};

export const graphs: Problem[] = [
  p(200, "Number of Islands", "M", "graphs", numberOfIslands),
  p(133, "Clone Graph", "M", "graphs"),
  p(695, "Max Area of Island", "M", "graphs"),
  p(417, "Pacific Atlantic Water Flow", "M", "graphs"),
  p(130, "Surrounded Regions", "M", "graphs"),
  p(994, "Rotting Oranges", "M", "graphs"),
  p(286, "Walls and Gates", "M", "graphs"),
  p(207, "Course Schedule", "M", "graphs", courseSchedule),
  p(210, "Course Schedule II", "M", "graphs"),
  p(684, "Redundant Connection", "M", "graphs"),
  p(323, "Number of Connected Components in an Undirected Graph", "M", "graphs"),
  p(261, "Graph Valid Tree", "M", "graphs"),
  p(127, "Word Ladder", "H", "graphs"),
];
