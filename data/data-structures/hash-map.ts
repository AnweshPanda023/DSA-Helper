import type { DataStructure } from "../types";

export const hashMap: DataStructure = {
  slug: "hash-map",
  name: "Hash Map / Hash Set",
  tagline: "Instant lookup by key — the #1 way to trade memory for speed.",
  mentalModel: {
    analogy:
      "A coat-check room. You hand over a coat and get a numbered ticket; later, the ticket tells the attendant exactly which hook to check — no searching through every coat. The 'ticket number' is the hash of your key.",
    underTheHood:
      "Internally it's an array of buckets. A hash function turns a key into a big integer; `hash % capacity` picks a bucket index. If two keys land in the same bucket (a collision), the bucket holds a small list (chaining) or probes for the next free slot (open addressing, which CPython uses). When the table gets too full (load factor ≈ 2/3) it doubles in size and re-inserts everything, which is why inserts are O(1) *amortised*. Keys must be hashable (immutable): ints, strings, tuples — not lists.",
    diagram: `keys:   "cat"   "dog"   "emu"
          |       |       |
        hash()  hash()  hash()   -> integers
          |       |       |
        % 8     % 8     % 8      -> bucket index
          v       v       v
 index:  0   1   2   3   4   5   6   7
       [   ][cat][   ][   ][dog][emu][   ][   ]
                 \\_ collision? chain or probe`,
  },
  implementation: [
    {
      title: "HashMap with separate chaining + resizing",
      description:
        "Each bucket is a list of [key, value] pairs. Doubling the capacity when load > 0.75 keeps the chains short.",
      code: `class HashMap:
    def __init__(self, capacity: int = 8):
        self._buckets: list[list[list]] = [[] for _ in range(capacity)]
        self._size = 0

    def _bucket(self, key) -> list[list]:
        return self._buckets[hash(key) % len(self._buckets)]

    def put(self, key, value) -> None:
        bucket = self._bucket(key)
        for pair in bucket:
            if pair[0] == key:           # key exists -> overwrite
                pair[1] = value
                return
        bucket.append([key, value])      # new key
        self._size += 1
        if self._size / len(self._buckets) > 0.75:
            self._resize()               # keep chains short -> O(1) average

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default

    def remove(self, key) -> bool:
        bucket = self._bucket(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self._size -= 1
                return True
        return False

    def __contains__(self, key) -> bool:
        return any(k == key for k, _ in self._bucket(key))

    def __len__(self) -> int:
        return self._size

    def _resize(self) -> None:
        old = self._buckets
        self._buckets = [[] for _ in range(len(old) * 2)]
        self._size = 0
        for bucket in old:               # indexes change when capacity changes -> must re-insert
            for k, v in bucket:
                self.put(k, v)`,
    },
  ],
  stdlib: [
    {
      title: "dict and set — your daily drivers",
      code: `seen = {}                      # or dict()
seen["a"] = 1
"a" in seen                    # O(1) membership
seen.get("z", 0)               # safe lookup with default
del seen["a"]

unique = {1, 2, 3}             # set: keys only
unique.add(4)
unique & {2, 3, 9}             # intersection -> {2, 3}`,
    },
    {
      title: "defaultdict and Counter — remove boilerplate",
      code: `from collections import defaultdict, Counter

groups = defaultdict(list)     # missing key -> new empty list
for word in ["eat", "tea", "tan"]:
    groups["".join(sorted(word))].append(word)

freq = Counter("mississippi")  # Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})
freq.most_common(2)            # [('i', 4), ('s', 4)]`,
    },
  ],
  complexity: [
    { operation: "Access", average: "O(1)", worst: "O(n)", note: "by key; worst case = all keys collide" },
    { operation: "Search", average: "O(1)", worst: "O(n)", note: "`key in d`" },
    { operation: "Insert", average: "O(1)", worst: "O(n)", note: "amortised; resize costs O(n) occasionally" },
    { operation: "Delete", average: "O(1)", worst: "O(n)" },
  ],
  complexityNote:
    "Iteration over keys is O(n). Dicts preserve insertion order (Python 3.7+), but sets do not.",
  reachFor: [
    { keyword: "“have I seen this before?”", why: "membership in O(1) with a set" },
    { keyword: "“count / frequency of …”", why: "Counter or dict of counts" },
    { keyword: "“find a pair that sums to …”", why: "store complements while scanning" },
    { keyword: "“group by …” / “anagrams”", why: "canonical key → list of items" },
    { keyword: "“duplicate”, “unique”, “first non-repeating”", why: "set / counts" },
    { keyword: "“subarray sum equals k”", why: "prefix sums → map of prefix_sum: count" },
    { keyword: "cache / memoisation", why: "map from state to computed answer" },
  ],
  relatedProblems: ["two-sum", "contains-duplicate", "group-anagrams", "longest-consecutive-sequence"],
};
