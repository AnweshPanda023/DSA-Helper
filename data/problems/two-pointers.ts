import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "two-pointers", { ...content })
 */
export const twoPointers: Problem[] = [
  p(125, "Valid Palindrome", "E", "two-pointers"),
  p(167, "Two Sum II - Input Array Is Sorted", "M", "two-pointers"),
  p(15, "3Sum", "M", "two-pointers"),
  p(11, "Container With Most Water", "M", "two-pointers"),
  p(42, "Trapping Rain Water", "H", "two-pointers"),
];
