import { p } from "./helpers";
import type { Problem, ProblemContent } from "../types";

const mergeIntervals: ProblemContent = {
  statement:
    "Given a list of `[start, end]` intervals, merge all overlapping intervals and return the non-overlapping intervals that cover exactly the same ranges.",
  examples: [
    { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" },
    {
      input: "intervals = [[1,4],[4,5]]",
      output: "[[1,5]]",
      note: "Intervals that merely touch are considered overlapping.",
    },
  ],
  patternName: "Sort by start, then sweep and merge",

  hints: [
    {
      level: "Nudge",
      text: "Imagine the intervals were sorted by their start. Which other intervals could possibly overlap with the one you're currently looking at?",
    },
    {
      level: "Approach",
      text: "Sort by start. Keep an output list. For each interval: if its start ≤ the end of the *last* output interval, they overlap → extend that end to `max(old_end, new_end)`. Otherwise append it as a new block.",
    },
    {
      level: "Edge Case",
      text: "Touching intervals `[1,4]` and `[4,5]` must merge (use `<=`). A fully contained interval like `[2,3]` inside `[1,10]` must NOT shrink the block (use `max`). The input isn't guaranteed to be sorted.",
    },
  ],

  intuition: {
    bruteForce:
      "Repeatedly compare every pair of intervals, merge any that overlap, and loop until nothing changes — O(n²) or worse, and the result depends on the order you happen to merge in.",
    whyItFails:
      "Overlap can *chain*: A overlaps B, B overlaps C, so A, B, C collapse into one. Without an order you can't know when you're finished or which intervals to compare.",
    aha: "After sorting by start, an interval that overlaps the current merged block must come **immediately after it** — nothing later can reach back. So you only ever compare against the *last* merged block's end.",
    mentalShift:
      "Sorting converts a 2-D 'who overlaps whom' puzzle into a 1-D left-to-right sweep. Most interval problems start with the sort.",
  },

  pseudocode: [
    "Sort intervals by start.",
    "merged ← empty list",
    "For each (start, end) in sorted order:",
    "    If merged is non-empty AND start ≤ merged.last.end:",
    "        merged.last.end ← max(merged.last.end, end)",
    "    Else:",
    "        append [start, end] to merged",
    "Return merged.",
  ],

  solution: {
    code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    # The whole trick: after sorting by start, only the LAST merged block can overlap the next interval.
    intervals.sort(key=lambda iv: iv[0])

    merged: list[list[int]] = []

    for start, end in intervals:
        # '<=' (not '<'): [1,4] and [4,5] touch, and the problem says they merge
        if merged and start <= merged[-1][1]:
            # max(): a contained interval like [2,3] inside [1,10] must not SHRINK the block
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])    # gap found -> begin a new block

    return merged`,
    time: {
      value: "O(n log n)",
      explanation: "Sorting dominates; the sweep afterwards is a single O(n) pass.",
    },
    space: {
      value: "O(n)",
      explanation: "The output list (plus O(log n)–O(n) auxiliary space used by the sort).",
    },
  },

  pitfalls: [
    {
      title: "Forgetting to sort (or sorting by end)",
      description:
        "The sweep only works when intervals are ordered by start. Unsorted input makes the 'compare with last block' shortcut miss overlaps entirely.",
    },
    {
      title: "Using `<` instead of `<=`",
      description:
        "`[1,4]` and `[4,5]` share the point 4 and must become `[1,5]`. With `<` you return them separately. Always re-read whether the problem treats touching as overlapping.",
      buggy: `if merged and start < merged[-1][1]:`,
      fixed: `if merged and start <= merged[-1][1]:`,
    },
    {
      title: "Overwriting the end instead of taking the max",
      description:
        "`[[1,10],[2,3]]` → assigning `merged[-1][1] = end` shrinks the block to `[1,3]` and loses coverage. A contained interval must leave the end unchanged.",
      buggy: `merged[-1][1] = end`,
      fixed: `merged[-1][1] = max(merged[-1][1], end)`,
    },
  ],

  connections: [
    {
      slug: "insert-interval",
      sameTemplate: "Merge overlapping intervals by extending to `min(start)` / `max(end)`.",
      whatChanged:
        "The list is already sorted, so no sort is needed: do three linear phases — copy everything *before*, merge everything that *overlaps* the new interval, copy everything *after*.",
    },
    {
      slug: "non-overlapping-intervals",
      sameTemplate: "Sort, then sweep while remembering the end of the last kept interval.",
      whatChanged:
        "Instead of merging you *remove* the minimum number of intervals: on overlap, keep the one with the smaller end (greedy) and count a removal.",
    },
    {
      slug: "meeting-rooms-ii",
      sameTemplate: "Sort by start and reason about which intervals overlap at a point in time.",
      whatChanged:
        "You need the *maximum number of simultaneous* intervals, so track end times in a min-heap (or sweep sorted starts vs sorted ends) instead of one running block.",
    },
  ],

  recall: {
    patternName: "Intervals: sort by start, then linear sweep/merge",
    timeComplexity: "O(n log n) time, O(n) space",
    keyTrick:
      "After sorting by start, compare only against the last merged block: overlap if start ≤ last.end → extend with max(end); otherwise start a new block.",
  },
};

export const intervals: Problem[] = [
  p(57, "Insert Interval", "M", "intervals"),
  p(56, "Merge Intervals", "M", "intervals", mergeIntervals),
  p(435, "Non-overlapping Intervals", "M", "intervals"),
  p(252, "Meeting Rooms", "E", "intervals"),
  p(253, "Meeting Rooms II", "M", "intervals"),
  p(1851, "Minimum Interval to Include Each Query", "H", "intervals"),
];
