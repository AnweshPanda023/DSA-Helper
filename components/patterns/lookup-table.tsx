"use client";

import { useMemo, useState } from "react";
import { CATEGORY_BY_ID } from "@/data/categories";
import { LOOKUP } from "@/data/patterns/lookup";
import { TEMPLATE_BY_ID } from "@/data/patterns/templates";
import type { CategoryId } from "@/data/types";
import { cn } from "@/lib/utils";
import { SearchIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ProblemChips } from "./problem-chips";

export function LookupTable() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const categories = useMemo(() => Array.from(new Set(LOOKUP.map((r) => r.category))), []);

  const rows = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return LOOKUP.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      const hay = `${r.clue} ${r.technique} ${r.why}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [query, category]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-80">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle" width={14} height={14} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && (e.currentTarget.blur(), setQuery(""))}
            placeholder='Type a clue: "sorted", "k-th", "prefix"…'
            aria-label="Search clues"
            id="problem-search"
            className="h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm outline-none placeholder:text-subtle focus:border-accent/60"
          />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
          <button
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={cn(
              "rounded-md border px-2.5 py-1 text-xs font-medium transition",
              category === "all" ? "border-accent/50 bg-accent-soft text-fg" : "border-border text-muted hover:text-fg",
            )}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-md border px-2.5 py-1 text-xs font-medium transition",
                category === c ? "border-accent/50 bg-accent-soft text-fg" : "border-border text-muted hover:text-fg",
              )}
            >
              {CATEGORY_BY_ID[c].name}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="hidden grid-cols-[1.2fr_1fr_1fr] gap-6 border-b border-border px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-subtle md:grid">
          <span>If the problem says…</span>
          <span>→ Try</span>
          <span>Practice</span>
        </div>

        {rows.length === 0 && <p className="px-5 py-10 text-center text-sm text-muted">No clue matches. Try fewer words.</p>}

        <ul className="divide-y divide-border/60">
          {rows.map((r) => {
            const tpl = r.templateId ? TEMPLATE_BY_ID[r.templateId] : undefined;
            return (
              <li key={r.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1.2fr_1fr_1fr] md:gap-6">
                <div>
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_BY_ID[r.category].accent }} />
                    <span className="text-[11px] text-subtle">{CATEGORY_BY_ID[r.category].name}</span>
                  </div>
                  <p className="text-[15px] leading-6 text-fg">{r.clue}</p>
                </div>
                <div>
                  <p className="text-[15px] font-medium leading-6 text-[#c9c0ff]">
                    <span className="mr-1.5 text-subtle md:hidden">→</span>
                    {r.technique}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    <RichText text={r.why} />
                  </p>
                  {tpl && (
                    <a href={`#tpl-${tpl.id}`} className="mt-1.5 inline-block text-xs text-accent hover:underline">
                      Jump to {tpl.name} template ↓
                    </a>
                  )}
                </div>
                <ProblemChips slugs={r.examples} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
