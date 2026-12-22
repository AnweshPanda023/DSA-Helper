import type { DataStructure } from "../types";
import { hashMap } from "./hash-map";
import { linkedList } from "./linked-list";
import { stack } from "./stack";
import { queueDeque } from "./queue-deque";
import { heap } from "./heap";
import { binaryTree } from "./binary-tree";
import { trie } from "./trie";
import { graph } from "./graph";
import { unionFind } from "./union-find";

/** Order here = order in the UI. Add new structures by creating a file and listing it. */
export const DATA_STRUCTURES: DataStructure[] = [
  hashMap,
  linkedList,
  stack,
  queueDeque,
  heap,
  binaryTree,
  trie,
  graph,
  unionFind,
];

export function getDataStructure(slug: string): DataStructure | undefined {
  return DATA_STRUCTURES.find((d) => d.slug === slug);
}
