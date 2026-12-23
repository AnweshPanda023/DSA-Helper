import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const longestSubstring: ProblemContent = {
  statement:
    "Given a string `s`, return the length of the longest *substring* (contiguous characters) that contains no repeated character.",
  examples: [
    { input: 's = "abcabcbb"', output: "3", note: '"abc"' },
    { input: 's = "pwwkew"', output: "3", note: '"wke" — a substring, not the subsequence "pwke".' },
    { input: 's = "bbbbb"', output: "1" },
  ],
  patternName: "Sliding Window (variable size) + last-seen map",

  patternId: "variable-window",
  mnemonic: "No repeats = “Duplicate walks in, left edge jumps past it” → Sliding Window",
  walkthrough: {
    sampleInput: "s = \"abcab\"",
    steps: [
      "Start at 'a' and extend: a, ab, abc, then 'a' repeats. Best is 3.",
      "Start over at 'b' and re-read 'b' and 'c' from scratch.",
      "Repeat for every start position."
    ],
    visual: `start 0:  a b c |a      length 3
start 1:    b c a |b    'b','c' re-read
start 2:      c a b     'c','a' re-read`,
    bottleneck: "Every new start index rebuilds a set of characters it already checked",
    complexity: "O(n²)",
  },

  hints: [
    {
      level: "Nudge",
      text: "A substring is contiguous, so it's described by a left and right edge. When extending the right edge hits a repeated letter, what has to happen to the left edge?",
    },
    {
      level: "Approach",
      text: "Keep a window `[left, right]` that is always duplicate-free. Move `right` one step at a time. If `s[right]` already sits inside the window, push `left` just past its previous position. Track the maximum `right - left + 1`.",
    },
    {
      level: "Edge Case",
      text: "Try `\"abba\"`. When the final `a` arrives, its *previous* index (0) is already left of the window. `left` must never move backwards — only react to duplicates that are inside the window.",
    },
  ],

  intuition: {
    bruteForce:
      "Enumerate every substring (O(n²)) and check each for duplicates (O(n)), giving O(n³) — or O(n²) with an early break.",
    whyItFails:
      "When you find a duplicate at `right`, brute force throws everything away and restarts from `left + 1`. But the characters between `left + 1` and `right - 1` were *already proven unique* — you re-verify the same characters over and over.",
    aha: "The window is an **invariant** ('everything inside is unique'). A new duplicate only invalidates the part of the window up to the old copy, so jump `left` straight to `old_index + 1` instead of restarting.",
    mentalShift:
      "Don't restart — *repair*. Both pointers only ever move forward, so each index is visited at most twice and the whole thing is O(n).",
  },

  pseudocode: [
    "Keep a left edge and remember where each character was last seen.",
    "Move the right edge across the string one character at a time.",
    "If this character already sits inside the window, jump the left edge just past it.",
    "Record the newest position of this character.",
    "Keep the longest window length seen.",
  ],

  solution: {
    code: `def length_of_longest_substring(s: str) -> int:
    last_seen: dict[str, int] = {}              # [1] char -> latest index
    left = best = 0

    for right, ch in enumerate(s):              # [2]
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1            # [3] never move left backwards
        last_seen[ch] = right                   # [4]
        best = max(best, right - left + 1)      # [5]

    return best`,
    time: {
      value: "O(n)",
      explanation: "`right` visits each index once and `left` only jumps forward — never revisits.",
    },
    space: {
      value: "O(min(n, Σ))",
      explanation: "The map holds at most one entry per distinct character (Σ = alphabet size).",
    },
    alternatives: [
      {
        title: "Set + while-loop shrink (equivalent, slightly slower)",
        note: "Easier to reason about at first: shrink one character at a time until the duplicate is gone. Same O(n) amortised because `left` still only moves forward.",
        code: `def length_of_longest_substring_set(s: str) -> int:
    window: set[str] = set()
    left = best = 0
    for right, ch in enumerate(s):
        while ch in window:            # shrink until the duplicate leaves
            window.remove(s[left])
            left += 1
        window.add(ch)
        best = max(best, right - left + 1)
    return best`,
      },
    ],
  },

  pitfalls: [
    {
      title: "Letting `left` move backwards ('abba')",
      description:
        "Writing `left = last_seen[ch] + 1` without the `>= left` guard breaks on `\"abba\"`: when the second `a` arrives its stale index 0 drags `left` back to 1, and the answer becomes 3 instead of 2.",
      buggy: `if ch in last_seen:
    left = last_seen[ch] + 1           # may jump BACKWARDS`,
      fixed: `if ch in last_seen and last_seen[ch] >= left:
    left = last_seen[ch] + 1
# (equivalent: left = max(left, last_seen[ch] + 1))`,
    },
    {
      title: "Off-by-one in the window length",
      description:
        "Both ends are inclusive, so the length is `right - left + 1`. Forgetting the `+ 1` returns answers that are one too small.",
    },
    {
      title: "Confusing substring with subsequence",
      description:
        "`\"pwwkew\"` → 3 (`\"wke\"`), not 4 (`\"pwke\"`). Characters must be *adjacent*, which is exactly why a window (and not a set of chosen letters) is the right model.",
    },
  ],

  connections: [
    {
      slug: "longest-repeating-character-replacement",
      sameTemplate: "Variable-size window that grows with `right` and repairs itself with `left`.",
      whatChanged:
        "The invariant changes from 'all unique' to `window_len − max_freq ≤ k`, so you track character *counts* instead of last-seen indices.",
    },
    {
      slug: "permutation-in-string",
      sameTemplate: "Slide a window over `s` while maintaining a character-count map.",
      whatChanged:
        "The window is **fixed size** (`len(pattern)`): add the new right char, remove the old left char, and compare counts.",
    },
    {
      slug: "minimum-window-substring",
      sameTemplate: "Expand `right`, then shrink `left` while the window satisfies a condition.",
      whatChanged:
        "You now look for the *shortest* valid window, so you record the answer *while shrinking* (inside the inner `while`) rather than while growing.",
    },
  ],

  recall: {
    patternName: "Sliding window (variable size) with a last-seen index map",
    timeComplexity: "O(n) time, O(min(n, alphabet)) space",
    keyTrick:
      "On a duplicate, jump `left` to old_index + 1 (only if old_index ≥ left) instead of restarting — the window is repaired, never rebuilt.",
  },
};

export const slidingWindow: Problem[] = [
  p(121, "Best Time to Buy and Sell Stock", "E", "sliding-window"),
  p(3, "Longest Substring Without Repeating Characters", "M", "sliding-window", longestSubstring),
  p(424, "Longest Repeating Character Replacement", "M", "sliding-window"),
  p(567, "Permutation in String", "M", "sliding-window"),
  p(76, "Minimum Window Substring", "H", "sliding-window"),
  p(239, "Sliding Window Maximum", "H", "sliding-window"),
];
