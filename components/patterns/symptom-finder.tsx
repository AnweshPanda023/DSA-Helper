"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { DATA_STRUCTURE_BY_ID } from "@/data/data-structures";
import { PATTERNS } from "@/data/patterns";
import { cn } from "@/lib/utils";
import type { Pattern, Symptom } from "@/types/dsa";
import { ArrowRightIcon, SearchIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { Kbd } from "../ui/badges";
import { ProblemChips } from "./problem-chips";

interface Row {
  symptom: Symptom;
  pattern: Pattern;
  haystack: string;
}

const ROWS: Row[] = PATTERNS.flatMap((pattern) =>
  pattern.symptoms.map((symptom) => ({
    symptom,
    pattern,
    haystack: `${symptom.clue} ${symptom.keywords.join(" ")} ${pattern.name} ${pattern.tagline}`.toLowerCase(),
  })),
);

interface Props {
  selected: Pattern | null;
  onSelect: (id: Pattern["id"]) => void;
  onOpenTemplates: (id: Pattern["id"]) => void;
}

/** "If you see X → try Y": a search box and clickable symptom cards that resolve to a pattern. */
export function SymptomFinder({ selected, onSelect, onOpenTemplates }: Props) {
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  const rows = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return ROWS;
    return ROWS.filter((r) => tokens.every((t) => r.haystack.includes(t)));
  }, [query]);

  function pick(id: Pattern["id"]) {
    onSelect(id);
    // On narrow screens the result panel sits below the cards: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
    }
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className="min-w-0">
        <div className="relative mb-4">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            id="problem-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                e.currentTarget.blur();
              } else if (e.key === "Enter" && rows.length > 0) {
                pick(rows[0].pattern.id);
              }
            }}
            placeholder='Describe the problem: "kth largest", "sorted", "shortest path", "brackets"…'
            className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-16 text-sm text-fg outline-none transition placeholder:text-subtle focus:border-accent/60"
            aria-label="Filter symptoms"
          />
          <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-[11px] text-subtle">
            <Kbd>/</Kbd>
          </span>
        </div>

        <p className="mb-3 text-xs text-subtle" aria-live="polite">
          {rows.length} of {ROWS.length} clues{query && " match"} · click a card to see the pattern
        </p>

        {rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-strong p-10 text-center text-sm text-muted">
            No clue matches “{query}”. Try a shorter word like <em>sorted</em>, <em>graph</em> or <em>subarray</em>.
          </div>
        ) : (
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {rows.map(({ symptom, pattern }) => {
              const active = selected?.id === pattern.id;
              return (
                <li key={symptom.id}>
                  <button
                    type="button"
                    onClick={() => pick(pattern.id)}
                    aria-pressed={active}
                    className={cn(
                      "group flex h-full w-full flex-col justify-between gap-3 rounded-xl border p-4 text-left transition",
                      active
                        ? "border-accent/50 bg-accent-soft"
                        : "border-border bg-surface/60 hover:border-border-strong hover:bg-hover/40",
                    )}
                  >
                    <span className="text-sm leading-6 text-fg">
                      <span className="mr-1.5 text-[11px] font-medium uppercase tracking-wider text-subtle">If you see</span>
                      <br />
                      {symptom.clue}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-medium text-accent">
                      <ArrowRightIcon width={14} height={14} className="shrink-0 transition group-hover:translate-x-0.5" />
                      Try {pattern.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <aside ref={panelRef} className="scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
        {selected ? <PatternPanel pattern={selected} onOpenTemplates={onOpenTemplates} /> : <EmptyPanel />}
      </aside>
    </div>
  );
}

function EmptyPanel() {
  return (
    <div className="rounded-xl border border-dashed border-border-strong p-8 text-center">
      <p className="text-sm font-medium text-fg">Pick a clue</p>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        Click any “If you see …” card and the matching pattern, why it works, and what to watch out for will show up here.
      </p>
    </div>
  );
}

function PatternPanel({ pattern, onOpenTemplates }: { pattern: Pattern; onOpenTemplates: (id: Pattern["id"]) => void }) {
  return (
    <div key={pattern.id} className="animate-fade-in max-h-[calc(100vh-6.5rem)] space-y-5 overflow-y-auto rounded-xl border border-border-strong bg-surface p-5">
      <header>
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-accent">Try this pattern</p>
        <h2 className="text-xl font-semibold tracking-tight">{pattern.name}</h2>
        <p className="mt-1.5 text-sm leading-6 text-muted">{pattern.tagline}</p>
      </header>

      <section>
        <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-subtle">Why it works</h3>
        <p className="text-sm leading-6 text-fg/90">
          <RichText text={pattern.why} />
        </p>
      </section>

      <section className="rounded-lg border border-medium/20 bg-medium/5 p-3.5">
        <h3 className="mb-1 text-xs font-medium uppercase tracking-wider text-medium">Watch out</h3>
        <p className="text-sm leading-6 text-muted">
          <RichText text={pattern.watchOut} />
        </p>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">Other clues for this pattern</h3>
        <ul className="space-y-1.5 text-sm text-muted">
          {pattern.symptoms.map((s) => (
            <li key={s.id} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{s.clue}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">Data structures involved</h3>
        <div className="flex flex-wrap gap-1.5">
          {pattern.dataStructures.map((id) => (
            <Link
              key={id}
              href={`/data-structures#${id}`}
              className="rounded-md border border-border bg-bg/60 px-2 py-1 text-xs text-muted transition hover:border-accent/50 hover:text-fg"
            >
              {DATA_STRUCTURE_BY_ID[id].name}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">Practice</h3>
        <ProblemChips slugs={pattern.problems} />
      </section>

      <button
        type="button"
        onClick={() => onOpenTemplates(pattern.id)}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-110"
      >
        Open the {pattern.templates.length === 1 ? "template" : `${pattern.templates.length} templates`}
        <ArrowRightIcon width={14} height={14} />
      </button>
    </div>
  );
}
