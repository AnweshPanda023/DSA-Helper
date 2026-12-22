import type { DataStructure } from "../types";

export const trie: DataStructure = {
  slug: "trie",
  name: "Trie (Prefix Tree)",
  tagline: "Store many words so that every shared prefix is stored once — prefix queries cost O(word length).",
  mentalModel: {
    analogy:
      "A phone's autocomplete. Type 'ca' and the phone is already standing at the 'c → a' junction with branches 'r', 't', 'p' leading to car, cat, cap. Words that begin the same share the same path, like a road network that forks only where words differ.",
    underTheHood:
      "Each node holds a map from a character to a child node, plus an `is_end` flag marking that the path so far spells a complete word. Inserting 'cat' walks/creates c → a → t and flags the last node. Searching or checking a prefix walks the same path: O(L) for a word of length L, independent of how many words are stored. Memory is the trade-off: every distinct prefix node costs space (a dict per node here; a fixed 26-slot array in competitive code).",
    diagram: `Words: car, cat, cap, dog

root
 ├─ c ── a ──┬─ r*    (* = is_end)
 │           ├─ t*
 │           └─ p*
 └─ d ── o ── g*`,
  },
  implementation: [
    {
      title: "Trie with insert / search / starts_with",
      code: `class TrieNode:
    def __init__(self):
        self.children: dict[str, "TrieNode"] = {}
        self.is_end = False                       # True if a word ends exactly here


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:          # O(L)
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()    # create the branch on demand
            node = node.children[ch]
        node.is_end = True                        # mark: "car" is a word, not just a prefix of "cart"

    def _walk(self, s: str) -> TrieNode | None:
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if node is None:
                return None                       # path breaks -> nothing with this prefix
        return node

    def search(self, word: str) -> bool:          # whole word exists?
        node = self._walk(word)
        return node is not None and node.is_end   # reaching the node isn't enough; it must END a word

    def starts_with(self, prefix: str) -> bool:   # any word begins with prefix?
        return self._walk(prefix) is not None`,
    },
    {
      title: "Wildcard search ('.' matches any letter)",
      description: "The trie's superpower: branching on '.' tries every child.",
      code: `def search_with_dots(root: TrieNode, word: str) -> bool:
    def dfs(i: int, node: TrieNode) -> bool:
        if i == len(word):
            return node.is_end
        ch = word[i]
        if ch == ".":
            return any(dfs(i + 1, child) for child in node.children.values())
        child = node.children.get(ch)
        return child is not None and dfs(i + 1, child)
    return dfs(0, root)`,
    },
  ],
  stdlib: [
    {
      title: "No stdlib trie — a nested dict is the usual shortcut",
      description:
        "For quick scripts you can fake one with nested dicts and a sentinel key for 'end of word'.",
      code: `END = "$"                         # sentinel that can't be a letter

def build(words):
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})   # create-or-descend in one call
        node[END] = True
    return root

trie = build(["car", "cat"])
"c" in trie and "a" in trie["c"]    # prefix check`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(L)", worst: "O(L)", note: "L = length of the word/prefix" },
    { operation: "Search", average: "O(L)", worst: "O(L)", note: "independent of the number of words" },
    { operation: "Insert", average: "O(L)", worst: "O(L)" },
    { operation: "Delete", average: "O(L)", worst: "O(L)", note: "prune now-empty nodes on the way back up" },
  ],
  complexityNote: "Space is O(total characters) in the worst case (no shared prefixes) × child-map overhead.",
  reachFor: [
    { keyword: "“prefix”, “starts with”, “autocomplete”", why: "walk the shared path" },
    { keyword: "“dictionary of words” + many queries", why: "preprocess words once" },
    { keyword: "“wildcard / pattern with ‘.’”", why: "branch over children on the wildcard" },
    { keyword: "“find all words on a board (Boggle)”", why: "DFS on the grid while walking the trie to prune" },
    { keyword: "“longest common prefix”", why: "follow the path while it has a single child" },
    { keyword: "“maximum XOR of two numbers”", why: "binary trie over bits" },
  ],
  relatedProblems: ["implement-trie-prefix-tree", "design-add-and-search-words-data-structure", "word-search-ii"],
};
