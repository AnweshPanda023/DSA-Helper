import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "heap", { ...content })
 */
export const heap: Problem[] = [
  p(703, "Kth Largest Element in a Stream", "E", "heap"),
  p(1046, "Last Stone Weight", "E", "heap"),
  p(973, "K Closest Points to Origin", "M", "heap"),
  p(215, "Kth Largest Element in an Array", "M", "heap"),
  p(621, "Task Scheduler", "M", "heap"),
  p(355, "Design Twitter", "M", "heap"),
  p(295, "Find Median from Data Stream", "H", "heap"),
];
