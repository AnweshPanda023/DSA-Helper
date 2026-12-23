import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "dp-2d", { ...content })
 */
export const dp2d: Problem[] = [
  p(62, "Unique Paths", "M", "dp-2d"),
  p(1143, "Longest Common Subsequence", "M", "dp-2d"),
  p(309, "Best Time to Buy and Sell Stock with Cooldown", "M", "dp-2d"),
  p(518, "Coin Change II", "M", "dp-2d"),
  p(494, "Target Sum", "M", "dp-2d"),
  p(97, "Interleaving String", "M", "dp-2d"),
  p(329, "Longest Increasing Path in a Matrix", "H", "dp-2d"),
  p(115, "Distinct Subsequences", "H", "dp-2d"),
  p(72, "Edit Distance", "M", "dp-2d"),
  p(312, "Burst Balloons", "H", "dp-2d"),
  p(10, "Regular Expression Matching", "H", "dp-2d"),
];
