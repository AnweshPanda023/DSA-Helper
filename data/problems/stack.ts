import { p } from "./helpers";
import type { Problem } from "../types";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "stack", { ...content })
 */
export const stack: Problem[] = [
  p(20, "Valid Parentheses", "E", "stack"),
  p(155, "Min Stack", "M", "stack"),
  p(150, "Evaluate Reverse Polish Notation", "M", "stack"),
  p(22, "Generate Parentheses", "M", "stack"),
  p(739, "Daily Temperatures", "M", "stack"),
  p(853, "Car Fleet", "M", "stack"),
  p(84, "Largest Rectangle in Histogram", "H", "stack"),
];
