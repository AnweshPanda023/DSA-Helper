/**
 * Sanity-checks the content layer. Run with `npm run validate`.
 * Useful after batch-adding problems: catches duplicate slugs, wrong counts,
 * broken cross-references and malformed hints.
 */
import { CATEGORIES } from "../data/categories";
import { ALL_PROBLEMS, getProblem } from "../data/problems";
import { DATA_STRUCTURES } from "../data/data-structures";
import { LOOKUP } from "../data/patterns/lookup";
import { TEMPLATES } from "../data/patterns/templates";
import { DECISION_TREE } from "../data/patterns/decision-tree";
import type { DecisionNode } from "../data/types";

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

// --- helpers --------------------------------------------------------------
const checkSlugs = (where: string, list: string[]) =>
  list.forEach((s) => !getProblem(s) && err(`${where}: unknown problem slug "${s}"`));

const templateIds = new Set(TEMPLATES.map((t) => t.id));
const checkTemplate = (where: string, id?: string) =>
  id && !templateIds.has(id) && err(`${where}: unknown templateId "${id}"`);

// --- data structures -----------------------------------------------------
for (const ds of DATA_STRUCTURES) {
  checkSlugs(`data-structure ${ds.slug}`, ds.relatedProblems);
  if (ds.complexity.length < 4) err(`data-structure ${ds.slug}: needs Access/Search/Insert/Delete rows`);
}

// --- patterns ---------------------------------------------------------------
for (const row of LOOKUP) {
  checkSlugs(`lookup ${row.id}`, row.examples);
  checkTemplate(`lookup ${row.id}`, row.templateId);
}

const nodeIds = new Set(DECISION_TREE.map((n) => n.id));
const walk = (n: DecisionNode) => {
  for (const o of n.options) {
    if (typeof o.next === "string") {
      if (!nodeIds.has(o.next)) err(`decision ${n.id}: missing node "${o.next}"`);
    } else {
      checkSlugs(`decision ${n.id}`, o.next.result.examples);
      checkTemplate(`decision ${n.id}`, o.next.result.templateId);
    }
  }
};
DECISION_TREE.forEach(walk);

// --- summary ----------------------------------------------------------------
const authored = ALL_PROBLEMS.filter((p) => p.content).length;
console.log(`Categories: ${CATEGORIES.length}`);
console.log(`Problems:   ${ALL_PROBLEMS.length} (${authored} fully authored)`);
console.log(`Structures: ${DATA_STRUCTURES.length} · Templates: ${TEMPLATES.length} · Lookup rows: ${LOOKUP.length}`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  errors.forEach((e) => console.error(" - " + e));
  process.exit(1);
}
console.log("OK ✔");
