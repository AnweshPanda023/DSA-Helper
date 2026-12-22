/**
 * Sanity-checks the content layer. Run with `npm run validate`.
 * Catches duplicate slugs, wrong counts, broken cross-references, malformed hints,
 * incomplete encyclopedia / pattern entries and leftover placeholder text.
 */
import { CATEGORIES } from "../data/categories";
import { DATA_STRUCTURES } from "../data/data-structures";
import { FILL_MARKER, PATTERNS } from "../data/patterns";
import { ALL_PROBLEMS, getProblem, toMeta } from "../data/problems";
import { matchProblems } from "../lib/linked-problems";
import { renderTemplate } from "../lib/template";
import { DATA_STRUCTURE_IDS, PATTERN_IDS } from "../types/dsa";

const errors: string[] = [];
const err = (msg: string) => errors.push(msg);

// --- problems -------------------------------------------------------------
const slugs = new Set<string>();
for (const pr of ALL_PROBLEMS) {
  if (slugs.has(pr.slug)) err(`duplicate slug: ${pr.slug}`);
  slugs.add(pr.slug);

  const c = pr.content;
  if (!c) continue;
  const levels = c.hints.map((h) => h.level).join(",");
  if (levels !== "Nudge,Approach,Edge Case") err(`${pr.slug}: hints must be Nudge,Approach,Edge Case (got ${levels})`);
  if (c.pitfalls.length < 2 || c.pitfalls.length > 3) err(`${pr.slug}: needs 2-3 pitfalls`);
  if (c.connections.length < 2 || c.connections.length > 3) err(`${pr.slug}: needs 2-3 connections`);
  for (const conn of c.connections) {
    if (!getProblem(conn.slug)) err(`${pr.slug}: connection slug not found: ${conn.slug}`);
  }
}

const checkSlugs = (where: string, list: string[]) =>
  list.forEach((s) => !getProblem(s) && err(`${where}: unknown problem slug "${s}"`));

/** No placeholder text anywhere in the authored reference data. */
function checkNoPlaceholders(where: string, value: unknown) {
  const text = JSON.stringify(value);
  for (const bad of ["TODO", "FIXME", "lorem ipsum", "placeholder", "coming soon", "TBD"]) {
    if (text.toLowerCase().includes(bad.toLowerCase())) err(`${where}: contains "${bad}"`);
  }
}

// --- data structures --------------------------------------------------------
const catalog = ALL_PROBLEMS.map(toMeta);
const OPERATIONS = ["Access", "Search", "Insert", "Delete"];

if (DATA_STRUCTURES.length !== 10) err(`expected 10 data structures, found ${DATA_STRUCTURES.length}`);
const dsIds = DATA_STRUCTURES.map((d) => d.id);
if (new Set(dsIds).size !== dsIds.length) err("duplicate data structure ids");
for (const id of DATA_STRUCTURE_IDS) if (!dsIds.includes(id)) err(`missing data structure: ${id}`);

for (const ds of DATA_STRUCTURES) {
  const w = `data-structure ${ds.id}`;
  checkNoPlaceholders(w, ds);
  const ops = ds.complexity.map((r) => r.operation);
  if (OPERATIONS.some((o, i) => ops[i] !== o)) err(`${w}: complexity rows must be ${OPERATIONS.join("/")}`);
  if (ds.signals.length < 3 || ds.signals.length > 4) err(`${w}: needs 3-4 signals (has ${ds.signals.length})`);
  if (ds.implementation.length < 1) err(`${w}: needs a from-scratch implementation`);
  if (ds.stdlib.samples.length < 1) err(`${w}: needs a stdlib sample`);
  if (ds.stdlib.gotchas.length < 2) err(`${w}: needs at least 2 gotchas`);
  if (!ds.mentalModel.analogy || !ds.mentalModel.memoryExplanation) err(`${w}: incomplete mental model`);
  checkSlugs(w, ds.problemMatch.pinned ?? []);
  const linked = matchProblems(ds.problemMatch, catalog);
  if (linked.length < 3) err(`${w}: only ${linked.length} linked problems`);
}

// --- patterns ---------------------------------------------------------------
if (PATTERNS.length !== 10) err(`expected 10 patterns, found ${PATTERNS.length}`);
const patternIds = PATTERNS.map((p) => p.id);
for (const id of PATTERN_IDS) if (!patternIds.includes(id)) err(`missing pattern: ${id}`);

const symptomIds = new Set<string>();
let symptomCount = 0;
let templateCount = 0;
for (const p of PATTERNS) {
  const w = `pattern ${p.id}`;
  checkNoPlaceholders(w, p);
  checkSlugs(w, p.problems);
  for (const id of p.dataStructures) if (!dsIds.includes(id)) err(`${w}: unknown data structure "${id}"`);
  if (p.symptoms.length < 3) err(`${w}: needs at least 3 symptom cards`);
  if (p.templates.length < 1) err(`${w}: needs a template`);

  for (const s of p.symptoms) {
    symptomCount++;
    if (symptomIds.has(s.id)) err(`${w}: duplicate symptom id ${s.id}`);
    symptomIds.add(s.id);
  }

  for (const t of p.templates) {
    templateCount++;
    const tw = `${w} template ${t.id}`;
    const shown = renderTemplate(t.skeleton, false);
    const hidden = renderTemplate(t.skeleton, true);
    if (shown.fillLines.length < 2 || shown.fillLines.length > 6) {
      err(`${tw}: needs 2-6 "${FILL_MARKER}" lines (has ${shown.fillLines.length})`);
    }
    if (shown.fillLines.length !== hidden.fillLines.length) err(`${tw}: fill lines lost when hiding comments`);
    if (hidden.code.includes("#")) err(`${tw}: hide-comments left a '#' behind`);
  }
}

// The ten triggers the spec calls for must all be reachable by their keywords.
const REQUIRED: Array<[string, string]> = [
  ["binary-search", "Sorted array or monotonic search space"],
  ["sliding-window", "Contiguous subarray / substring + longest, shortest, or sum"],
  ["two-pointers", "Pairs / triplets in a sorted array, or a palindrome"],
  ["stack", "Next greater / smaller element, or nested brackets"],
  ["heap", "Top K / Kth largest / merge K sorted"],
  ["backtracking", "All combinations, permutations, or subsets"],
  ["bfs", "Shortest path in an unweighted grid / graph"],
  ["graph-connectivity", "Connected components, cycles, or dependencies"],
  ["dp", "Count ways, min / max cost, overlapping subproblems"],
  ["intervals", "Overlapping ranges or meeting schedules"],
];
for (const [id, clue] of REQUIRED) {
  const p = PATTERNS.find((x) => x.id === id);
  if (!p?.symptoms.some((s) => s.clue === clue)) err(`pattern ${id}: missing required symptom "${clue}"`);
}

// --- summary ----------------------------------------------------------------
const authored = ALL_PROBLEMS.filter((p) => p.content).length;
console.log(`Categories: ${CATEGORIES.length}`);
console.log(`Problems:   ${ALL_PROBLEMS.length} (${authored} fully authored)`);
console.log(`Structures: ${DATA_STRUCTURES.length}`);
console.log(`Patterns:   ${PATTERNS.length} · symptom cards: ${symptomCount} · templates: ${templateCount}`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}
console.log("OK ✔");
