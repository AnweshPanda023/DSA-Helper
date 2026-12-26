import type { DryRunStep, TraceCell, TraceTone } from "@/types/dsa";

const cell = (value: string, tone: TraceTone = "idle", pointers?: string[], label?: string): TraceCell => ({
  value,
  tone,
  pointers,
  label,
});

export interface DryRun {
  dryRunInput: string;
  dryRunSteps: DryRunStep[];
}

export const DRY_RUNS: Record<string, DryRun> = {
  "two-sum": {
    dryRunInput: "nums = [2, 7, 11, 15], target = 9",
    dryRunSteps: [
      {
        plain: "The memory of numbers already seen starts empty. We will walk left to right.",
        python: "seen = {}",
        panels: [
          { kind: "cells", caption: "nums", cells: [cell("2", "idle", undefined, "0"), cell("7", "idle", undefined, "1"), cell("11", "idle", undefined, "2"), cell("15", "idle", undefined, "3")] },
          { kind: "map", caption: "seen", entries: [] },
        ],
      },
      {
        plain: "At index 0 the value is 2. The partner it needs is 9 − 2 = 7. 7 is not in memory yet.",
        python: "need = target - x\nif need in seen:",
        panels: [
          { kind: "cells", caption: "nums", cells: [cell("2", "active", ["i"], "0"), cell("7", "idle", undefined, "1"), cell("11", "idle", undefined, "2"), cell("15", "idle", undefined, "3")] },
          { kind: "map", caption: "looking for 7", entries: [] },
        ],
      },
      {
        plain: "Remember 2 and its index, then move on.",
        python: "seen[x] = i",
        panels: [
          { kind: "cells", caption: "nums", cells: [cell("2", "visited", undefined, "0"), cell("7", "idle", undefined, "1"), cell("11", "idle", undefined, "2"), cell("15", "idle", undefined, "3")] },
          { kind: "map", caption: "seen", entries: [{ key: "2", value: "0", tone: "visited" }] },
        ],
      },
      {
        plain: "At index 1 the value is 7. The partner is 9 − 7 = 2, and 2 is already in memory at index 0.",
        python: "if need in seen:\n    return [seen[need], i]",
        panels: [
          { kind: "cells", caption: "nums", cells: [cell("2", "done", undefined, "0"), cell("7", "active", ["i"], "1"), cell("11", "muted", undefined, "2"), cell("15", "muted", undefined, "3")] },
          { kind: "map", caption: "seen", entries: [{ key: "2", value: "0", tone: "done" }] },
        ],
      },
      {
        plain: "Return the two indices. We never looked at 11 or 15.",
        python: "return [0, 1]",
        panels: [{ kind: "cells", caption: "answer", cells: [cell("0", "done"), cell("1", "done")] }],
      },
    ],
  },

  "longest-substring-without-repeating-characters": {
    dryRunInput: 's = "abcab"',
    dryRunSteps: [
      {
        plain: "Left edge starts at 0. No character has been seen.",
        python: "left = best = 0\nlast_seen = {}",
        panels: [
          { kind: "cells", caption: "s", cells: ["a", "b", "c", "a", "b"].map((ch, i) => cell(ch, "idle", i === 0 ? ["L"] : undefined, String(i))) },
        ],
      },
      {
        plain: "Right reaches index 2. The window is a b c, all new, so the best length is 3.",
        python: "best = max(best, right - left + 1)",
        panels: [
          {
            kind: "cells",
            caption: "window [0..2]",
            cells: [cell("a", "window", ["L"], "0"), cell("b", "window", undefined, "1"), cell("c", "active", ["R"], "2"), cell("a", "idle", undefined, "3"), cell("b", "idle", undefined, "4")],
          },
          { kind: "map", caption: "last seen", entries: [{ key: "a", value: "0" }, { key: "b", value: "1" }, { key: "c", value: "2", tone: "active" }] },
        ],
      },
      {
        plain: "Index 3 is another a, and that a still sits inside the window at index 0. Slide left to index 1 so the window is unique again.",
        python: "if ch in last_seen and last_seen[ch] >= left:\n    left = last_seen[ch] + 1",
        panels: [
          {
            kind: "cells",
            caption: "duplicate a",
            cells: [cell("a", "bad", undefined, "0"), cell("b", "window", ["L"], "1"), cell("c", "window", undefined, "2"), cell("a", "active", ["R"], "3"), cell("b", "idle", undefined, "4")],
          },
        ],
      },
      {
        plain: "Index 4 is b, last seen at index 1, which is still inside the window. Left jumps to 2. The length is 3, so the best stays 3.",
        python: "left = last_seen[ch] + 1\nbest = max(best, right - left + 1)",
        panels: [
          {
            kind: "cells",
            caption: "window [2..4]",
            cells: [cell("a", "muted", undefined, "0"), cell("b", "muted", undefined, "1"), cell("c", "window", ["L"], "2"), cell("a", "window", undefined, "3"), cell("b", "active", ["R"], "4")],
          },
        ],
      },
      {
        plain: "The string is finished. The longest unique window had length 3.",
        python: "return best",
        panels: [{ kind: "cells", caption: "best = 3, one such window", cells: [cell("a", "done"), cell("b", "done"), cell("c", "done")] }],
      },
    ],
  },

  "number-of-islands": {
    dryRunInput: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]',
    dryRunSteps: [
      {
        plain: "Scan from the top-left. The island count starts at 0 and every cell is still land or water.",
        python: "islands = 0",
        panels: [
          {
            kind: "grid",
            caption: "grid",
            rows: [
              [cell("1"), cell("1"), cell("0", "muted")],
              [cell("0", "muted"), cell("1"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "muted"), cell("1")],
            ],
          },
        ],
      },
      {
        plain: "Cell (0,0) is land we have not sunk. That is a new island, so the count becomes 1. Sink it and start a flood.",
        python: "islands += 1\ngrid[r][c] = \"0\"\nqueue = deque([(r, c)])",
        panels: [
          {
            kind: "grid",
            rows: [
              [cell("0", "active", ["Q"], "0,0"), cell("1"), cell("0", "muted")],
              [cell("0", "muted"), cell("1"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "muted"), cell("1")],
            ],
          },
          { kind: "queue", caption: "queue", items: [{ value: "0,0", tone: "active" }] },
        ],
      },
      {
        plain: "From (0,0) the right neighbour (0,1) is land. Sink it as we enqueue it, so it cannot be queued twice.",
        python: "grid[nr][nc] = \"0\"\nqueue.append((nr, nc))",
        panels: [
          {
            kind: "grid",
            rows: [
              [cell("0", "visited"), cell("0", "active", undefined, "0,1"), cell("0", "muted")],
              [cell("0", "muted"), cell("1"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "muted"), cell("1")],
            ],
          },
          { kind: "queue", caption: "queue", items: [{ value: "0,1", tone: "active" }] },
        ],
      },
      {
        plain: "From (0,1) the cell below, (1,1), is land. Sink it too. The first island is now fully water.",
        python: "while queue:\n    cr, cc = queue.popleft()",
        panels: [
          {
            kind: "grid",
            rows: [
              [cell("0", "visited"), cell("0", "visited"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "visited", undefined, "1,1"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "muted"), cell("1")],
            ],
          },
        ],
      },
      {
        plain: "The scan later finds land at (2,2). It is a second island. Sink that single cell. The answer is 2.",
        python: "return islands",
        panels: [
          {
            kind: "grid",
            rows: [
              [cell("0", "visited"), cell("0", "visited"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "visited"), cell("0", "muted")],
              [cell("0", "muted"), cell("0", "muted"), cell("0", "done", undefined, "2,2")],
            ],
          },
        ],
      },
    ],
  },

  "course-schedule": {
    dryRunInput: "numCourses = 3, prerequisites = [[1,0],[2,1]]",
    dryRunSteps: [
      {
        plain: "Course 0 unlocks 1, and course 1 unlocks 2. Needs: 0 needs nothing, 1 needs one, 2 needs one.",
        python: "adj[pre].append(course)\nindegree[course] += 1",
        panels: [
          { kind: "list", caption: "unlocks", items: [{ value: "0 → 1" }, { value: "1 → 2" }, { value: "2 → —" }] },
          { kind: "cells", caption: "indegree", cells: [cell("0", "visited", undefined, "0"), cell("1", "idle", undefined, "1"), cell("1", "idle", undefined, "2")] },
        ],
      },
      {
        plain: "Only course 0 needs nothing, so it is the only one in the queue.",
        python: "queue = deque(c for c in range(n) if indegree[c] == 0)",
        panels: [{ kind: "queue", caption: "ready", items: [{ value: "0", tone: "active" }] }],
      },
      {
        plain: "Take course 0. It unlocks course 1, whose need drops from 1 to 0, so course 1 joins the queue.",
        python: "indegree[nxt] -= 1\nif indegree[nxt] == 0:\n    queue.append(nxt)",
        panels: [
          { kind: "cells", caption: "indegree", cells: [cell("0", "done", undefined, "0"), cell("0", "visited", undefined, "1"), cell("1", "idle", undefined, "2")] },
          { kind: "queue", caption: "ready", items: [{ value: "1", tone: "active" }] },
        ],
      },
      {
        plain: "Take course 1. Course 2's need drops to 0 and it joins the queue.",
        python: "node = queue.popleft()\nfinished += 1",
        panels: [
          { kind: "cells", caption: "indegree", cells: [cell("0", "done", undefined, "0"), cell("0", "done", undefined, "1"), cell("0", "visited", undefined, "2")] },
          { kind: "queue", caption: "ready", items: [{ value: "2", tone: "active" }] },
        ],
      },
      {
        plain: "Take course 2. Three courses finished, which equals numCourses, so every course can be finished.",
        python: "return finished == num_courses",
        panels: [{ kind: "list", caption: "order taken", items: [{ value: "0", tone: "done" }, { value: "1", tone: "done" }, { value: "2", tone: "done" }] }],
      },
    ],
  },

  "daily-temperatures": {
    dryRunInput: "temperatures = [73, 74, 71, 72]",
    dryRunSteps: [
      {
        plain: "Every answer starts at 0. The waiting line of unanswered days is empty.",
        python: "answer = [0] * len(temps)\nstack = []",
        panels: [
          { kind: "bars", caption: "temperatures", bars: [73, 74, 71, 72].map((value) => ({ value, label: String(value), tone: "idle" as const })) },
          { kind: "stack", caption: "waiting days", items: [] },
        ],
      },
      {
        plain: "Day 0 is 73. Nobody is waiting, so day 0 joins the line.",
        python: "stack.append(today)",
        panels: [
          { kind: "bars", bars: [{ value: 73, label: "73", tone: "active", pointers: ["i"] }, { value: 74, label: "74" }, { value: 71, label: "71" }, { value: 72, label: "72" }] },
          { kind: "stack", caption: "waiting", items: [{ value: "day 0 · 73", tone: "active" }] },
        ],
      },
      {
        plain: "Day 1 is 74, warmer than 73. Day 0 waited 1 day. The line is empty, then day 1 joins it.",
        python: "day = stack.pop()\nanswer[day] = today - day",
        panels: [
          { kind: "bars", bars: [{ value: 73, label: "73", tone: "visited" }, { value: 74, label: "74", tone: "active", pointers: ["i"] }, { value: 71, label: "71" }, { value: 72, label: "72" }] },
          { kind: "cells", caption: "answer", cells: [cell("1", "done", undefined, "0"), cell("0", "idle", undefined, "1"), cell("0", "idle", undefined, "2"), cell("0", "idle", undefined, "3")] },
          { kind: "stack", caption: "waiting", items: [{ value: "day 1 · 74", tone: "active" }] },
        ],
      },
      {
        plain: "Day 2 is 71, colder than 74, so it just waits on top of day 1.",
        python: "stack.append(today)",
        panels: [
          { kind: "bars", bars: [{ value: 73, label: "73", tone: "visited" }, { value: 74, label: "74", tone: "window" }, { value: 71, label: "71", tone: "active", pointers: ["i"] }, { value: 72, label: "72" }] },
          { kind: "stack", caption: "waiting", items: [{ value: "day 1 · 74" }, { value: "day 2 · 71", tone: "active" }] },
        ],
      },
      {
        plain: "Day 3 is 72, warmer than 71, so day 2 waited 1. 72 is not warmer than 74, so day 1 stays. Day 3 joins the line. Days left waiting keep answer 0.",
        python: "while stack and t > temps[stack[-1]]:\n    ...\nstack.append(today)",
        panels: [
          { kind: "cells", caption: "answer", cells: [cell("1", "done", undefined, "0"), cell("0", "idle", undefined, "1"), cell("1", "done", undefined, "2"), cell("0", "idle", undefined, "3")] },
          { kind: "stack", caption: "still waiting", items: [{ value: "day 1 · 74" }, { value: "day 3 · 72", tone: "active" }] },
        ],
      },
    ],
  },

  "coin-change": {
    dryRunInput: "coins = [1, 2, 5], amount = 5",
    dryRunSteps: [
      {
        plain: "Amount 0 needs 0 coins. Every other amount starts unknown.",
        python: 'dp = [0] + [float("inf")] * amount',
        panels: [{ kind: "cells", caption: "dp", cells: [cell("0", "done", undefined, "0"), cell("∞", "muted", undefined, "1"), cell("∞", "muted", undefined, "2"), cell("∞", "muted", undefined, "3"), cell("∞", "muted", undefined, "4"), cell("∞", "muted", undefined, "5")] }],
      },
      {
        plain: "Amount 1 can only end with a coin of 1. That leaves amount 0, so dp[1] = 1.",
        python: "dp[a] = min(dp[a], 1 + dp[a - coin])",
        panels: [{ kind: "cells", caption: "dp", cells: [cell("0", "done", undefined, "0"), cell("1", "active", ["a"], "1"), cell("∞", "muted", undefined, "2"), cell("∞", "muted", undefined, "3"), cell("∞", "muted", undefined, "4"), cell("∞", "muted", undefined, "5")] }],
      },
      {
        plain: "Amount 2: ending with coin 1 gives 1 + dp[1] = 2. Ending with coin 2 gives 1 + dp[0] = 1. Keep 1.",
        python: "for coin in coins:\n    dp[a] = min(dp[a], 1 + dp[a - coin])",
        panels: [{ kind: "cells", caption: "dp", cells: [cell("0", "done", undefined, "0"), cell("1", "done", undefined, "1"), cell("1", "active", ["a"], "2"), cell("∞", "muted", undefined, "3"), cell("∞", "muted", undefined, "4"), cell("∞", "muted", undefined, "5")] }],
      },
      {
        plain: "Amounts 3 and 4 fill the same way: 2 and then 2.",
        python: "for a in range(1, amount + 1):",
        panels: [{ kind: "cells", caption: "dp", cells: [cell("0", "done", undefined, "0"), cell("1", "done", undefined, "1"), cell("1", "done", undefined, "2"), cell("2", "done", undefined, "3"), cell("2", "visited", ["a"], "4"), cell("∞", "muted", undefined, "5")] }],
      },
      {
        plain: "Amount 5: coin 1 leaves 4 (answer 2), coin 2 leaves 3 (answer 2), coin 5 leaves 0 (answer 0). The best is 1 coin.",
        python: "return dp[amount]",
        panels: [{ kind: "cells", caption: "dp", cells: [cell("0", "done", undefined, "0"), cell("1", "done", undefined, "1"), cell("1", "done", undefined, "2"), cell("2", "done", undefined, "3"), cell("2", "done", undefined, "4"), cell("1", "done", ["a"], "5")] }],
      },
    ],
  },

  "invert-binary-tree": {
    dryRunInput: "root = [2, 1, 3]",
    dryRunSteps: [
      {
        plain: "The tree is not empty, so there is work to do at the root.",
        python: "if not root:\n    return None",
        panels: [
          {
            kind: "tree",
            caption: "before",
            nodes: [
              { id: "2", label: "2", tone: "active" },
              { id: "1", label: "1", parent: "2", side: "left" },
              { id: "3", label: "3", parent: "2", side: "right" },
            ],
          },
        ],
      },
      {
        plain: "Swap the root's children. 3 is now on the left and 1 is on the right.",
        python: "root.left, root.right = root.right, root.left",
        panels: [
          {
            kind: "tree",
            caption: "after the swap at 2",
            nodes: [
              { id: "2", label: "2", tone: "visited" },
              { id: "3", label: "3", parent: "2", side: "left", tone: "active" },
              { id: "1", label: "1", parent: "2", side: "right", tone: "active" },
            ],
          },
        ],
      },
      {
        plain: "Invert the left child. Node 3 is a leaf, so swapping its empty children changes nothing.",
        python: "invert_tree(root.left)",
        panels: [
          {
            kind: "tree",
            nodes: [
              { id: "2", label: "2", tone: "visited" },
              { id: "3", label: "3", parent: "2", side: "left", tone: "done" },
              { id: "1", label: "1", parent: "2", side: "right" },
            ],
          },
        ],
      },
      {
        plain: "Invert the right child. Node 1 is also a leaf. Hand the root back: the tree is mirrored.",
        python: "invert_tree(root.right)\nreturn root",
        panels: [
          {
            kind: "tree",
            caption: "after",
            nodes: [
              { id: "2", label: "2", tone: "done" },
              { id: "3", label: "3", parent: "2", side: "left", tone: "done" },
              { id: "1", label: "1", parent: "2", side: "right", tone: "done" },
            ],
          },
        ],
      },
    ],
  },

  "merge-intervals": {
    dryRunInput: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
    dryRunSteps: [
      {
        plain: "Sort by start. This input is already in that order. The result list starts empty.",
        python: "intervals.sort(key=lambda x: x[0])\nmerged = []",
        panels: [
          {
            kind: "intervals",
            caption: "sorted",
            items: [
              { start: 1, end: 3 },
              { start: 2, end: 6 },
              { start: 8, end: 10 },
              { start: 15, end: 18 },
            ],
          },
        ],
      },
      {
        plain: "The first interval has nothing to merge with, so it becomes the first result.",
        python: "merged.append([start, end])",
        panels: [{ kind: "intervals", caption: "merged", items: [{ start: 1, end: 3, tone: "active", label: "[1,3]" }] }],
      },
      {
        plain: "[2,6] starts at 2, which is not after the current end 3, so they overlap. Stretch the end to 6.",
        python: "if start <= merged[-1][1]:\n    merged[-1][1] = max(merged[-1][1], end)",
        panels: [
          {
            kind: "intervals",
            caption: "overlap",
            items: [
              { start: 1, end: 3, tone: "visited" },
              { start: 2, end: 6, tone: "active", label: "[2,6]" },
            ],
          },
          { kind: "intervals", caption: "merged", items: [{ start: 1, end: 6, tone: "active", label: "[1,6]" }] },
        ],
      },
      {
        plain: "[8,10] starts after 6, so it does not overlap. It starts a new block.",
        python: "merged.append([start, end])",
        panels: [
          {
            kind: "intervals",
            caption: "merged",
            items: [
              { start: 1, end: 6, tone: "visited" },
              { start: 8, end: 10, tone: "active" },
            ],
          },
        ],
      },
      {
        plain: "[15,18] also starts after the last end, so it is a third block. Return the three blocks.",
        python: "return merged",
        panels: [
          {
            kind: "intervals",
            caption: "answer",
            items: [
              { start: 1, end: 6, tone: "done" },
              { start: 8, end: 10, tone: "done" },
              { start: 15, end: 18, tone: "done" },
            ],
          },
        ],
      },
    ],
  },
};
