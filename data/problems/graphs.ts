import { p } from "./helpers";
import type { Problem, ProblemContent } from "../types";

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
    "islands ← 0",
    "For every cell (r, c) in row-major order:",
    "    If grid[r][c] is land:",
    "        islands ← islands + 1",
    "        flood_fill(r, c)",
    "flood_fill(r, c):",
    "    Put (r, c) in a queue and mark it visited (sink it).",
    "    While the queue isn't empty:",
    "        Pop a cell; for each of its 4 neighbours:",
    "            If in bounds AND land: mark visited, push to the queue.",
    "Return islands.",
  ],

  solution: {
    code: `from collections import deque

def num_islands(grid: list[list[str]]) -> int:
    if not grid:
        return 0

    rows, cols = len(grid), len(grid[0])
    islands = 0

    def sink(r: int, c: int) -> None:
        """BFS that turns every cell of this island into water."""
        queue = deque([(r, c)])
        grid[r][c] = "0"               # mark on ENQUEUE, not on pop, or a cell can be queued many times

        while queue:
            cr, cc = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):   # 4 directions only: diagonals don't connect
                nr, nc = cr + dr, cc + dc
                # Bounds check FIRST: grid[-1][...] would silently wrap around in Python
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                    grid[nr][nc] = "0"          # visited
                    queue.append((nr, nc))

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":      # first cell of a not-yet-seen island ('1' is a STRING)
                islands += 1
                sink(r, c)             # erase the whole island so it's counted exactly once

    return islands`,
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

export const graphs: Problem[] = [
  p(200, "Number of Islands", "M", "graphs", numberOfIslands),
  p(133, "Clone Graph", "M", "graphs"),
  p(695, "Max Area of Island", "M", "graphs"),
  p(417, "Pacific Atlantic Water Flow", "M", "graphs"),
  p(130, "Surrounded Regions", "M", "graphs"),
  p(994, "Rotting Oranges", "M", "graphs"),
  p(286, "Walls and Gates", "M", "graphs"),
  p(207, "Course Schedule", "M", "graphs"),
  p(210, "Course Schedule II", "M", "graphs"),
  p(684, "Redundant Connection", "M", "graphs"),
  p(323, "Number of Connected Components in an Undirected Graph", "M", "graphs"),
  p(261, "Graph Valid Tree", "M", "graphs"),
  p(127, "Word Ladder", "H", "graphs"),
];
