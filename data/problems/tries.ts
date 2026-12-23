import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "tries", { ...content })
 */
export const tries: Problem[] = [
  p(208, "Implement Trie (Prefix Tree)", "M", "tries"),
  p(211, "Design Add and Search Words Data Structure", "M", "tries"),
  p(212, "Word Search II", "H", "tries"),
];
