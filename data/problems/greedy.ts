import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "greedy", { ...content })
 */
export const greedy: Problem[] = [
  p(53, "Maximum Subarray", "M", "greedy"),
  p(55, "Jump Game", "M", "greedy"),
  p(45, "Jump Game II", "M", "greedy"),
  p(134, "Gas Station", "M", "greedy"),
  p(846, "Hand of Straights", "M", "greedy"),
  p(1899, "Merge Triplets to Form Target Triplet", "M", "greedy"),
  p(763, "Partition Labels", "M", "greedy"),
  p(678, "Valid Parenthesis String", "M", "greedy"),
];
