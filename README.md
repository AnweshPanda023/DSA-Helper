# PatternForge — master the NeetCode 150

A pattern-first, retention-focused study app for the NeetCode 150.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · no backend (progress lives in `localStorage`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run validate   # sanity-check all content (slugs, hints, cross-references)
npm run build
```

## What's inside

| Route | What it does |
| --- | --- |
| `/` | **Pattern-first dashboard.** All 150 problems in 18 categories, each with a *Pattern Trigger* badge and a mastery bar. Filters: difficulty, status (Unseen / Struggled / Mastered), due for review, lessons only, text search. **Daily Review** queue at the top. |
| `/problems/[slug]` | **4-step flow:** visualize the brute force → pattern shift, mnemonic and tap-to-reveal hints → pseudocode → Python with `# [n]` comments mapped to the pseudocode, complexity and pitfalls. **Active Recall** mode, notes, and a sticky spaced-repetition bar. |
| `/data-structures` | **Encyclopedia** with a sidebar over 10 structures (Dynamic Array, Hash Map/Set, Linked List, Stack, Queue/Deque, Heap, Binary Tree/BST, Trie, Graph, Union-Find). Each has a mental model + memory layout, a colour-coded complexity table, "when to reach for it" signals, a From-scratch / Interview-stdlib code toggle, and practice problems pulled automatically from the problem registry. |
| `/patterns` | **Patterns Hub.** 29 sub-pattern cards with tips and copy-paste Python (`FILL THIS IN` lines, Hide Comments), a grid/graph deep dive, and a searchable "If you see X" finder.
| `/quiz` | **Quiz.** 4 tap-to-answer modes plus a mixed round, 43 questions, category filter, streaks, score history, a reason for every option and retry of misses. | |

### Retention system

* Rate a problem **Forgot (1d) · Hard (3d) · Good (7d) · Easy (21d)** → due date is stored; due problems appear in *Daily Review* (and a badge in the nav).
* Status is derived from the latest rating: Forgot/Hard → *Struggled*, Good/Easy → *Mastered*, none → *Unseen*.
* **Active Recall** (`r`): hides hints/code/explanations; you type the pattern name, complexity and key trick, reveal, then self-grade. You get a suggested rating.
* "Start review" opens `/problems/<slug>?review=1`; rating there auto-advances to the next due problem after you rate.

### Keyboard

`Ctrl/⌘+K` command palette · `/` focus search · `g d` / `g p` / `g q` / `g s` go to Problems / Patterns / Quiz / Data Structures · `?` help.
Dashboard: `j`/`k` move between problems. Problem page: `1–4` steps, `h` next hint, `r` Active Recall, `Shift+1–4` rate, `[` `]` previous/next problem.
Patterns page: `/` focuses the search. Data Structures page: `j`/`k` switch structure, `1`/`2` switch code tab.

## Project layout

```
app/                    routes (dashboard, problems/[slug], patterns, quiz, data-structures)
components/             ui/ · layout/ · dashboard/ · problem/ · ds/ · patterns/ · quiz/
data/
  categories.ts         18 categories + pattern triggers
  problems/             one file per category  ← add problems here
    helpers.ts          p(...) factory
    index.ts            registry + lookup helpers
  data-structures.ts    the 10 encyclopedia entries (typed by types/dsa.ts)
  patterns.ts           29 sub-patterns in 11 groups + graph deep dive
  quizzes.ts            quiz questions (first option is the correct one)
types/
  dsa.ts                all shared types
lib/
  complexity.ts         Big-O string → colour tone (green / blue / yellow / orange)
  linked-problems.ts    auto-matches registry problems to a data structure
  quiz-store.ts         streaks and score history (localStorage)
  template.ts           comment stripping + FILL THIS IN line detection
  use-hash.ts           URL-fragment selection state
  srs.ts                ratings, intervals, status derivation
  date.ts               calendar-day helpers
  storage/              ProgressStorage interface + localStorage adapter
  progress/             external store (useSyncExternalStore), selectors, hooks
scripts/validate-data.ts
```

## Adding problems (batch-friendly)

All 150 problems are already registered as lightweight catalog entries (tracking, notes and
spaced repetition work for every one). Eight are fully authored:
Two Sum, Daily Temperatures, Course Schedule, Longest Substring Without Repeating Characters, Invert Binary Tree, Number of Islands,
Coin Change, Merge Intervals.

To author another problem, open its category file and pass a `ProblemContent` as the 5th argument of `p()`:

```ts
// data/problems/two-pointers.ts
p(167, "Two Sum II - Input Array Is Sorted", "M", "two-pointers", {
  statement: "…",
  examples: [{ input: "…", output: "…" }],
  patternName: "Two pointers (converging)",
  patternId: "opposite-ends",
  mnemonic: "…",
  walkthrough: { sampleInput: "…", steps: ["…"], visual: "…", bottleneck: "…", complexity: "O(n²)" },
  hints: [
    { level: "Nudge", text: "…" },
    { level: "Approach", text: "…" },
    { level: "Edge Case", text: "…" },
  ],
  intuition: { bruteForce: "…", whyItFails: "…", aha: "…", mentalShift: "…" },
  pseudocode: ["…"],
  solution: { code: "…", time: { value: "O(n)", explanation: "…" }, space: { value: "O(1)", explanation: "…" } },
  pitfalls: [/* 2–3 */],
  connections: [/* 2–3: { slug, sameTemplate, whatChanged } */],
  recall: { patternName: "…", timeComplexity: "…", keyTrick: "…" },
}),
```

Then run `npm run validate`. Because the schema is plain, serialisable TypeScript, content can be generated
in bulk (e.g. by an LLM emitting JSON that matches `ProblemContent`) and dropped in.

## Swapping `localStorage` for a database

Persistence is isolated behind one interface in `lib/storage/types.ts`:

```ts
interface ProgressStorage {
  load(): Promise<ProgressState>;
  save(state: ProgressState): Promise<void>;
  subscribe?(onExternalChange: () => void): () => void;
}
```

The stored shape (`ProgressState`) is already row-like — one `ProblemProgress` per problem
(`lastRating`, `dueDate`, `history[]`, `notes`, …). To move to a backend, implement that interface with
`fetch`/an ORM and call `configureStorage(myAdapter)` from `lib/progress/store.ts` once at app start.
No component needs to change. *Export JSON / Import* on the dashboard makes migrating existing data easy.
