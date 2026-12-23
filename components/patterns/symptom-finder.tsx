"use client";

import { useState } from "react";
import { PATTERNS } from "@/data/patterns";
import { cn } from "@/lib/utils";
import type { Pattern, Symptom } from "@/types/dsa";
import { ArrowRightIcon, SearchIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

const ROWS: { symptom: Symptom; pattern: Pattern; haystack: string }[] = PATTERNS.flatMap((pattern) =>
  pattern.symptoms.map((symptom) => ({
    symptom,
    pattern,
    haystack: `${symptom.clue} ${symptom.keywords.join(" ")} ${pattern.name}`.toLowerCase(),
  })),
);

interface Props {
  selected: Pattern | null;
  onSelect: (id: Pattern["id"]) => void;
  onOpenPattern: (id: Pattern["id"]) => void;
}

/** "If you see X → try Y": tap a clue to reveal the pattern inline. */
export function SymptomFinder({ selected, onSelect, onOpenPattern }: Props) {
  const [query, setQuery] = useState("");
  const [openClue, setOpenClue] = useState<string | null>(null);

  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = ROWS.filter((r) => tokens.every((t) => r.haystack.includes(t)));
  // A deep link selects a pattern before any card was tapped: expand its first clue.
  const expanded = openClue ?? selected?.symptoms[0].id ?? null;

  return (
    <div>
      <label className="relative mb-2 block">
        <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
        <input
          id="problem-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="kth largest, shortest path, brackets…"
          aria-label="Filter clues"
          className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-3 text-base text-fg outline-none placeholder:text-subtle focus:border-accent/60 md:text-sm"
        />
      </label>
      <p className="mb-3 text-xs text-subtle" aria-live="polite">
        {rows.length} of {ROWS.length} clues · tap one to see the pattern
      </p>

      {rows.length === 0 && (
        <p className="rounded-xl border border-dashed border-border-strong p-8 text-center text-sm text-muted">
          No clue matches. Try a shorter word like <em>sorted</em> or <em>graph</em>.
        </p>
      )}

      <ul className="grid items-start gap-2 sm:grid-cols-2">
        {rows.map(({ symptom, pattern }) => {
          const active = expanded === symptom.id;
          return (
            <li key={symptom.id} className={cn("rounded-xl border", active ? "border-accent/50 bg-accent-soft" : "border-border bg-surface/60")}>
              <button
                type="button"
                aria-expanded={active}
                onClick={() => {
                  setOpenClue(active ? "" : symptom.id);
                  if (!active) onSelect(pattern.id);
                }}
                className="w-full p-3.5 text-left"
              >
                <span className="block text-sm leading-6 text-fg">{symptom.clue}</span>
                <span className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-accent">
                  <ArrowRightIcon width={14} height={14} className="shrink-0" />
                  Try {pattern.name}
                </span>
              </button>
              {active && (
                <div className="animate-fade-in space-y-2.5 border-t border-accent/20 p-3.5">
                  <p className="text-sm leading-6 text-fg/90">
                    <RichText text={pattern.description} />
                  </p>
                  <p className="text-sm font-medium text-[#c9c0ff]">{pattern.tip}</p>
                  <button
                    type="button"
                    onClick={() => onOpenPattern(pattern.id)}
                    className="min-h-11 w-full rounded-lg bg-accent text-sm font-medium text-white hover:brightness-110"
                  >
                    Open template and tricks
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
