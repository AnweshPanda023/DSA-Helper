import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const dailyTemperatures: ProblemContent = {
  statement:
    "Given a list of daily temperatures, return for each day how many days you must wait for a warmer one. Use 0 if no warmer day ever comes.",
  examples: [
    { input: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]", output: "[1, 1, 4, 2, 1, 1, 0, 0]" },
    { input: "temperatures = [30, 20, 10]", output: "[0, 0, 0]", note: "It only gets colder." },
  ],
  patternName: "Monotonic Stack — next greater element",
  patternId: "monotonic-stack",
  mnemonic: "Daily Temperatures = “Cold days wait in line; a warm day serves them” → Monotonic Stack",
  walkthrough: {
    sampleInput: "temperatures = [75, 71, 69, 72]",
    steps: [
      "For day 0 (75) look ahead at 71, 69, 72. Nothing is warmer, so 0.",
      "For day 1 (71) look ahead at 69, then 72. Wait 2.",
      "For day 2 (69) look ahead at 72 again. Wait 1.",
    ],
    visual: "day0 75:  71 69 72   -> 0\nday1 71:     69 72   -> 2\nday2 69:        72   -> 1\n                 ^ 72 was read three times",
    bottleneck: "Each day re-scans the same future days",
    complexity: "O(n²)",
  },
  hints: [
    { level: "Nudge", text: "Flip the question: when you read a warm day, which *earlier* days have just found their answer?" },
    {
      level: "Approach",
      text: "Keep a stack of indexes still waiting. While today is warmer than the day on top, pop it: its wait is `today - that index`. Then push today.",
    },
    {
      level: "Edge Case",
      text: "Equal temperatures are **not** warmer, so compare with `>`. Days left in the stack keep their default 0.",
    },
  ],
  intuition: {
    bruteForce: "For every day, scan forward until a warmer one appears.",
    whyItFails: "Falling temperatures force every scan to run to the end.",
    aha: "Unanswered days always get colder toward the top of the stack, so one warm day can resolve several at once.",
    mentalShift: "Don't search the future from each day. Let each new day answer the past.",
  },
  pseudocode: [
    "Assume every answer is zero, and keep an empty waiting line of days.",
    "Visit the days in order.",
    "While today is warmer than the most recent waiting day, remove that day.",
    "Its answer is the number of days between it and today.",
    "Add today to the waiting line.",
  ],
  solution: {
    code: `def daily_temperatures(temps: list[int]) -> list[int]:
    answer = [0] * len(temps)               # [1]
    stack: list[int] = []                   # [1] indexes waiting for warmth

    for today, t in enumerate(temps):       # [2]
        while stack and t > temps[stack[-1]]:   # [3] strictly warmer
            day = stack.pop()
            answer[day] = today - day       # [4] distance, so we store indexes
        stack.append(today)                 # [5]

    return answer`,
    time: { value: "O(n)", explanation: "Every index is pushed once and popped at most once." },
    space: { value: "O(n)", explanation: "A strictly falling list leaves every index on the stack." },
  },
  pitfalls: [
    {
      title: "Storing temperatures instead of indexes",
      description: "You need the distance between days, and a temperature alone can't tell you where it was.",
      buggy: `stack.append(t)`,
      fixed: `stack.append(today)`,
    },
    {
      title: "Using >= instead of >",
      description: "An equal temperature is not warmer, so `>=` reports a wait that is too short.",
    },
  ],
  connections: [
    { slug: "largest-rectangle-in-histogram", sameTemplate: "A monotonic stack of indexes.", whatChanged: "The stack increases, and popping computes an area." },
    { slug: "car-fleet", sameTemplate: "Resolve earlier items with a stack.", whatChanged: "Sort by position first, then compare arrival times." },
  ],
  recall: {
    patternName: "Monotonic decreasing stack",
    timeComplexity: "O(n) time, O(n) space",
    keyTrick: "Stack the indexes of unanswered days; a warmer day pops them and records the distance.",
  },
};

export const stack: Problem[] = [
  p(20, "Valid Parentheses", "E", "stack"),
  p(155, "Min Stack", "M", "stack"),
  p(150, "Evaluate Reverse Polish Notation", "M", "stack"),
  p(22, "Generate Parentheses", "M", "stack"),
  p(739, "Daily Temperatures", "M", "stack", dailyTemperatures),
  p(853, "Car Fleet", "M", "stack"),
  p(84, "Largest Rectangle in Histogram", "H", "stack"),
];
