import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "math-geometry", { ...content })
 */
export const mathGeometry: Problem[] = [
  p(48, "Rotate Image", "M", "math-geometry"),
  p(54, "Spiral Matrix", "M", "math-geometry"),
  p(73, "Set Matrix Zeroes", "M", "math-geometry"),
  p(202, "Happy Number", "E", "math-geometry"),
  p(66, "Plus One", "E", "math-geometry"),
  p(50, "Pow(x, n)", "M", "math-geometry"),
  p(43, "Multiply Strings", "M", "math-geometry"),
  p(2013, "Detect Squares", "M", "math-geometry"),
];
