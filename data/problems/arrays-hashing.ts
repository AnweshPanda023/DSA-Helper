import { p } from "./helpers";
import type { Problem, ProblemContent } from "../types";

const twoSum: ProblemContent = {
  statement:
    "Given an integer array `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Exactly one valid pair exists and you may not use the same element twice.",
  examples: [
    { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", note: "2 + 7 = 9" },
    { input: "nums = [3, 3], target = 6", output: "[0, 1]", note: "Duplicates are fine — they are different indices." },
  ],
  patternName: "Hash Map — Complement Lookup",

  hints: [
    {
      level: "Nudge",
      text: "Pick any number x. Can you say *exactly* which value would have to pair with it to reach the target — without looking at the array?",
    },
    {
      level: "Approach",
      text: "That partner is `target - x`. Walk the array once and remember every value you've already passed in a hash map `{value: index}`. For each new x, ask the map: 'have I already seen `target - x`?'",
    },
    {
      level: "Edge Case",
      text: "Check the map *before* inserting the current number. Otherwise `nums = [3, 2, 4], target = 6` pairs the first 3 with itself. Also: negatives and zero need no special handling, and you must return indices, so don't sort.",
    },
  ],

  intuition: {
    bruteForce:
      "Try every pair with two nested loops and test whether they add to `target`. That's O(n²) comparisons.",
    whyItFails:
      "For every element the inner loop *searches* the rest of the array for its partner. You're repeating the same linear search n times — about 10⁸–10¹⁰ operations once n reaches tens of thousands.",
    aha: "Once you fix one number x, the partner is **forced**: it must be `target - x`. Finding a *known* value is a lookup, not a search — and a hash map does lookups in O(1).",
    mentalShift:
      "Stop asking 'which pair sums to target?'. Start asking 'have I already seen the complement of this number?'. Remember the past in a map and solve it in a single pass.",
  },

  pseudocode: [
    "Create an empty map `seen` (value → index).",
    "For each index `i` and value `x` in the array:",
    "    need ← target − x",
    "    If `need` is a key in `seen` → return [seen[need], i].",
    "    Otherwise store seen[x] ← i.",
    "(The problem guarantees an answer, so we never fall off the loop.)",
  ],

  solution: {
    code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}          # value -> index where we saw it

    for i, x in enumerate(nums):
        need = target - x              # the ONLY value that can pair with x

        # Check BEFORE inserting x: otherwise an element could pair with itself
        if need in seen:
            return [seen[need], i]

        seen[x] = i                    # remember x for the elements that come after it

    return []                          # unreachable per the constraints; keeps the type checker happy`,
    time: {
      value: "O(n)",
      explanation: "One pass; each dict lookup/insert is O(1) on average.",
    },
    space: {
      value: "O(n)",
      explanation: "In the worst case (no pair until the very end) we store almost every element.",
    },
    alternatives: [
      {
        title: "Two pointers on a sorted copy (when you only need values)",
        note: "Sorting destroys indices, so for *this* problem you'd have to carry (value, index) tuples — the hash map is simpler. But this is the exact trick behind Two Sum II.",
        code: `def two_sum_values(nums: list[int], target: int) -> tuple[int, int] | None:
    arr = sorted(nums)
    l, r = 0, len(arr) - 1
    while l < r:
        s = arr[l] + arr[r]
        if s == target:
            return arr[l], arr[r]
        if s < target:
            l += 1                     # need a bigger sum -> move the small end up
        else:
            r -= 1                     # need a smaller sum -> move the big end down
    return None`,
      },
    ],
  },

  pitfalls: [
    {
      title: "Inserting before checking → using one element twice",
      description:
        "If you write `seen[x] = i` first, then `nums = [3, 2, 4], target = 6` finds 3 in the map when processing the first 3 and returns `[0, 0]`.",
      buggy: `seen[x] = i
if target - x in seen:
    return [seen[target - x], i]   # may return [i, i]`,
      fixed: `if target - x in seen:
    return [seen[target - x], i]
seen[x] = i`,
    },
    {
      title: "Sorting and losing the original indices",
      description:
        "Sorting + two pointers is tempting, but the answer must be *indices of the original array*. Unless you carry `(value, index)` pairs, the positions are gone.",
    },
    {
      title: "Mapping index → value instead of value → index",
      description:
        "The map's *key* must be what you look up by. You look up by value (the complement), so the value is the key and the index is the payload. Reversing them brings back an O(n) search.",
    },
  ],

  connections: [
    {
      slug: "two-sum-ii-input-array-is-sorted",
      sameTemplate: "Find two numbers that add up to a target.",
      whatChanged:
        "The input is sorted, so you can drop the hash map and use two converging pointers: O(1) extra space instead of O(n).",
    },
    {
      slug: "3sum",
      sameTemplate: "Reduce 'find a tuple' to repeated Two Sum.",
      whatChanged:
        "Fix one number, then solve Two Sum II on the rest. The new difficulty is skipping duplicates so triplets aren't repeated.",
    },
    {
      slug: "contains-duplicate",
      sameTemplate: "Remember what you've seen in a hash structure while scanning once.",
      whatChanged:
        "No complement to compute — just check membership of x itself, so a `set` is enough instead of a dict.",
    },
  ],

  recall: {
    patternName: "Hash map complement lookup (one pass)",
    timeComplexity: "O(n) time, O(n) space",
    keyTrick:
      "For each x the partner is forced to be target − x, so look it up in a map of already-seen values (check before inserting).",
  },
};

export const arraysHashing: Problem[] = [
  p(217, "Contains Duplicate", "E", "arrays-hashing"),
  p(242, "Valid Anagram", "E", "arrays-hashing"),
  p(1, "Two Sum", "E", "arrays-hashing", twoSum),
  p(49, "Group Anagrams", "M", "arrays-hashing"),
  p(347, "Top K Frequent Elements", "M", "arrays-hashing"),
  p(271, "Encode and Decode Strings", "M", "arrays-hashing"),
  p(238, "Product of Array Except Self", "M", "arrays-hashing"),
  p(36, "Valid Sudoku", "M", "arrays-hashing"),
  p(128, "Longest Consecutive Sequence", "M", "arrays-hashing"),
];
