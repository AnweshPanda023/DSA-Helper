import { p } from "./helpers";
import type { Problem, ProblemContent } from "../../types/dsa";

const coinChange: ProblemContent = {
  statement:
    "Given coin denominations `coins` (unlimited supply of each) and a target `amount`, return the *fewest* coins needed to make exactly that amount, or -1 if it's impossible.",
  examples: [
    { input: "coins = [1, 2, 5], amount = 11", output: "3", note: "5 + 5 + 1" },
    { input: "coins = [2], amount = 3", output: "-1" },
    { input: "coins = [1], amount = 0", output: "0" },
  ],
  patternName: "1-D DP — unbounded knapsack (min coins per amount)",

  patternId: "dp-1d",
  mnemonic: "Coin Change = “Last coin + best of the rest” → 1D DP",
  walkthrough: {
    sampleInput: "coins = [1, 3, 4], amount = 6",
    steps: [
      "Try each coin first, then recurse on what is left.",
      "6 branches into 5, 3 and 2; each of those branches again.",
      "The same leftover amounts are solved over and over."
    ],
    visual: `            6
      /     |     \\
     5      3      2
   / | \\   / \\     |
  4  2  1  2  0    1
     ^         ^   ^  solved repeatedly`,
    bottleneck: "The recursion tree recomputes the same remaining amounts",
    complexity: "O(kⁿ)",
  },

  hints: [
    {
      level: "Nudge",
      text: "Greedy (always take the biggest coin) fails for `coins = [1, 3, 4], amount = 6` (greedy gives 4+1+1 = 3 coins, optimal is 3+3 = 2). Instead ask: what smaller version of the same question is hiding inside an amount of 6?",
    },
    {
      level: "Approach",
      text: "Let `dp[a]` = fewest coins that make amount `a`. If the last coin used is `c`, the rest is `dp[a - c]`, so `dp[a] = 1 + min(dp[a - c])` over all coins `c ≤ a`. Base case `dp[0] = 0`. Fill `a` from 1 up to `amount`.",
    },
    {
      level: "Edge Case",
      text: "Unreachable amounts must stay 'infinite' so they never win a `min` — convert to -1 at the end. Also handle `amount = 0` (answer 0) and coins bigger than the current amount (skip them; don't index negatively).",
    },
  ],

  intuition: {
    bruteForce:
      "Recursively try every coin at every step: `f(a) = 1 + min(f(a - c))`. Without caching this explores every ordering of coins — exponential, roughly O(S^amount).",
    whyItFails:
      "The recursion keeps re-solving the same sub-amounts. `f(3)` is recomputed through 6→5→3, 6→4→3, 6→3, … The work explodes even though there are only `amount + 1` *distinct* questions.",
    aha: "The best answer for amount `a` is **built from the best answers for smaller amounts** (optimal substructure), and those smaller answers repeat (overlapping subproblems) — so compute each one *once*.",
    mentalShift:
      "Don't construct the combination of coins. Build a *table of answers for every amount from 0 up to the target*; each cell just asks 'which last coin gives me the cheapest earlier cell?'.",
  },

  pseudocode: [
    "Make a table of the fewest coins for every amount, all unknown except zero, which needs none.",
    "Build amounts from 1 up to the target.",
    "For each amount, try every coin as the last one used.",
    "Keep the cheapest: one coin plus the best for what remains.",
    "If the target is still unknown, report that it is impossible.",
  ],

  solution: {
    code: `def coin_change(coins: list[int], amount: int) -> int:
    dp = [0] + [float("inf")] * amount          # [1]

    for a in range(1, amount + 1):              # [2]
        for coin in coins:                      # [3]
            if coin <= a:
                dp[a] = min(dp[a], 1 + dp[a - coin])   # [4]

    return dp[amount] if dp[amount] != float("inf") else -1   # [5]`,
    time: {
      value: "O(amount × len(coins))",
      explanation: "A table of amount + 1 states, each trying every coin.",
    },
    space: {
      value: "O(amount)",
      explanation: "The 1-D dp table. (Only dp for smaller amounts is reused.)",
    },
    alternatives: [
      {
        title: "Top-down memoisation (same recurrence, written recursively)",
        note: "Easier to derive: write the brute-force recursion first, then add a cache. Same complexity, but bottom-up avoids recursion-depth issues for large amounts.",
        code: `from functools import lru_cache

def coin_change_memo(coins: list[int], amount: int) -> int:
    @lru_cache(maxsize=None)
    def solve(rem: int) -> float:
        if rem == 0:
            return 0
        if rem < 0:
            return float("inf")        # overshot: this path is invalid
        return 1 + min((solve(rem - c) for c in coins), default=float("inf"))

    ans = solve(amount)
    return -1 if ans == float("inf") else int(ans)`,
      },
    ],
  },

  pitfalls: [
    {
      title: "Trusting greedy",
      description:
        "Taking the largest coin first is wrong for non-canonical coin systems. `[1, 3, 4]` with amount 6 → greedy uses 3 coins (4+1+1), the optimum is 2 (3+3). Whenever local choices can block a better global combo, you need DP.",
    },
    {
      title: "Initialising the table with 0 (or forgetting dp[0] = 0)",
      description:
        "`min()` against an initial 0 always returns 0, so every amount looks free. Initialise to 'infinity' and set only `dp[0] = 0`.",
      buggy: `dp = [0] * (amount + 1)       # min(0, anything) == 0`,
      fixed: `dp = [amount + 1] * (amount + 1)
dp[0] = 0`,
    },
    {
      title: "Negative index wrap-around (missing `c <= a`)",
      description:
        "If a coin is larger than `a`, `dp[a - c]` is `dp[-something]`. Python does *not* error — it reads from the end of the list and quietly gives wrong answers. Always guard with `if c <= a`.",
    },
  ],

  connections: [
    {
      slug: "coin-change-ii",
      sameTemplate: "Unbounded knapsack over amounts with the same coin loop.",
      whatChanged:
        "You *count combinations* instead of minimising: `dp[a] += dp[a - c]`. Loop order flips to **coins outer, amounts inner** so that [1,2] and [2,1] aren't counted twice.",
    },
    {
      slug: "climbing-stairs",
      sameTemplate: "`dp[i]` built from `dp[i − step]` for a fixed set of steps.",
      whatChanged:
        "The 'coins' are steps `{1, 2}` and you *count ways* (sum) rather than minimise. Only the last two values are needed, so space drops to O(1).",
    },
    {
      slug: "word-break",
      sameTemplate: "`dp[i]` is true if some 'piece' ending at i extends a true earlier state.",
      whatChanged:
        "Pieces are dictionary words of varying length (compare strings), and the state is a **boolean** instead of a minimum.",
    },
  ],

  recall: {
    patternName: "1-D DP / unbounded knapsack (min coins to reach each amount)",
    timeComplexity: "O(amount × coins) time, O(amount) space",
    keyTrick:
      "dp[a] = 1 + min(dp[a − c]) over coins c ≤ a, with dp[0] = 0 and everything else 'infinity' (→ −1 if still infinite).",
  },
};

export const dp1d: Problem[] = [
  p(70, "Climbing Stairs", "E", "dp-1d"),
  p(746, "Min Cost Climbing Stairs", "E", "dp-1d"),
  p(198, "House Robber", "M", "dp-1d"),
  p(213, "House Robber II", "M", "dp-1d"),
  p(5, "Longest Palindromic Substring", "M", "dp-1d"),
  p(647, "Palindromic Substrings", "M", "dp-1d"),
  p(91, "Decode Ways", "M", "dp-1d"),
  p(322, "Coin Change", "M", "dp-1d", coinChange),
  p(152, "Maximum Product Subarray", "M", "dp-1d"),
  p(139, "Word Break", "M", "dp-1d"),
  p(300, "Longest Increasing Subsequence", "M", "dp-1d"),
  p(416, "Partition Equal Subset Sum", "M", "dp-1d"),
];
