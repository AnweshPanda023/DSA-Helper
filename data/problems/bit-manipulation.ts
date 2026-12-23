import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "bit-manipulation", { ...content })
 */
export const bitManipulation: Problem[] = [
  p(136, "Single Number", "E", "bit-manipulation"),
  p(191, "Number of 1 Bits", "E", "bit-manipulation"),
  p(338, "Counting Bits", "E", "bit-manipulation"),
  p(190, "Reverse Bits", "E", "bit-manipulation"),
  p(268, "Missing Number", "E", "bit-manipulation"),
  p(371, "Sum of Two Integers", "M", "bit-manipulation"),
  p(7, "Reverse Integer", "M", "bit-manipulation"),
];
