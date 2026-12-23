import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const twoSum: ProblemContent = {
  statement:
    "Given an integer array `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Exactly one valid pair exists and you may not use the same element twice.",
  examples: [
    { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", note: "2 + 7 = 9" },
    { input: "nums = [3, 3], target = 6", output: "[0, 1]", note: "Duplicates are fine — they are different indices." },
  ],
  patternName: "Hash Map — Complement Lookup",

  patternId: "hash-set",
  mnemonic: "Two Sum = “Have I seen my complement before?” → Hash Map",
  walkthrough: {
    sampleInput: "nums = [2, 7, 11, 15], target = 18",
    steps: [
      "Take 2 and try it with 7, 11 and 15. None makes 18.",
      "Take 7 and try it with 11 and 15. 7 + 11 = 18.",
      "In the worst case every pair gets tried."
    ],
    visual: `i=0 (2):  [2] 7  11  15   -> 2+7, 2+11, 2+15
i=1 (7):   2 [7] 11  15   -> 7+11 ✓

11 and 15 were already read once, then read again.`,
    bottleneck: "Nested loop re-scans the same elements looking for a partner",
    complexity: "O(n²)",
  },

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
    "Start an empty memory of numbers already seen, each with its position.",
    "Walk the list once, one number at a time.",
    "Work out the partner this number needs: target minus the number.",
    "If the partner is in memory, answer with both positions.",
    "Otherwise remember this number and its position.",
  ],

  solution: {
    code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}          # [1] value -> index

    for i, x in enumerate(nums):       # [2]
        need = target - x              # [3] the only value that can pair with x
        if need in seen:               # [4] check BEFORE inserting x
            return [seen[need], i]
        seen[x] = i                    # [5]

    return []`,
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
