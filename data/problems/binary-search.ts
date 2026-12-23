import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "binary-search", { ...content })
 */
export const binarySearch: Problem[] = [
  p(704, "Binary Search", "E", "binary-search"),
  p(74, "Search a 2D Matrix", "M", "binary-search"),
  p(875, "Koko Eating Bananas", "M", "binary-search"),
  p(153, "Find Minimum in Rotated Sorted Array", "M", "binary-search"),
  p(33, "Search in Rotated Sorted Array", "M", "binary-search"),
  p(981, "Time Based Key-Value Store", "M", "binary-search"),
  p(4, "Median of Two Sorted Arrays", "H", "binary-search"),
];
