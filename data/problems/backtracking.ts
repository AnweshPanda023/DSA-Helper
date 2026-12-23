import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "backtracking", { ...content })
 */
export const backtracking: Problem[] = [
  p(78, "Subsets", "M", "backtracking"),
  p(39, "Combination Sum", "M", "backtracking"),
  p(46, "Permutations", "M", "backtracking"),
  p(90, "Subsets II", "M", "backtracking"),
  p(40, "Combination Sum II", "M", "backtracking"),
  p(79, "Word Search", "M", "backtracking"),
  p(131, "Palindrome Partitioning", "M", "backtracking"),
  p(17, "Letter Combinations of a Phone Number", "M", "backtracking"),
  p(51, "N-Queens", "H", "backtracking"),
];
