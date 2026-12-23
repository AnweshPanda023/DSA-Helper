import { p } from "./helpers";
import type { Problem } from "../../types/dsa";

/**
 * Catalog entries only. To fully author a problem, pass a ProblemContent:
 *   p(id, title, "M", "linked-list", { ...content })
 */
export const linkedList: Problem[] = [
  p(206, "Reverse Linked List", "E", "linked-list"),
  p(21, "Merge Two Sorted Lists", "E", "linked-list"),
  p(143, "Reorder List", "M", "linked-list"),
  p(19, "Remove Nth Node From End of List", "M", "linked-list"),
  p(138, "Copy List with Random Pointer", "M", "linked-list"),
  p(2, "Add Two Numbers", "M", "linked-list"),
  p(141, "Linked List Cycle", "E", "linked-list"),
  p(287, "Find the Duplicate Number", "M", "linked-list"),
  p(146, "LRU Cache", "M", "linked-list"),
  p(23, "Merge k Sorted Lists", "H", "linked-list"),
  p(25, "Reverse Nodes in k-Group", "H", "linked-list"),
];
