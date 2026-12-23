"use client";

import { useEffect, useState } from "react";
import { PATTERN_GROUPS, PATTERNS } from "@/data/patterns";
import { useHash } from "@/lib/use-hash";
import { cn } from "@/lib/utils";
import type { PatternGroupId, PatternId } from "@/types/dsa";
import { SearchIcon } from "../ui/icons";
import { GraphDeepDive } from "./graph-deep-dive";
import { PatternCard } from "./pattern-card";
import { SymptomFinder } from "./symptom-finder";

type View = "cards" | "symptoms";

const scrollToPattern = (id: string) => document.getElementById(id)?.scrollIntoView({ block: "start" });

export function PatternsExplorer() {
  const [view, setView] = useState<View>("cards");
  const [group, setGroup] = useState<PatternGroupId | "all">("all");
  const [query, setQuery] = useState("");
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [hash, setHash] = useHash();
  const selected = PATTERNS.find((p) => p.id === hash) ?? null;

  // Deep links (/patterns#union-find) scroll to their card.
  useEffect(() => {
    if (hash) scrollToPattern(hash);
  }, [hash]);

  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = PATTERNS.filter((p) => {
    if (group !== "all" && p.group !== group) return false;
    const hay = `${p.name} ${p.description} ${p.tip} ${p.whenToUse.join(" ")} ${p.symptoms.flatMap((s) => s.keywords).join(" ")}`.toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });

  const isOpen = (id: string) => overrides[id] ?? id === hash;

  function openCard(id: PatternId) {
    setGroup("all");
    setQuery("");
    setOverrides((o) => ({ ...o, [id]: true }));
    setView("cards");
    setHash(id);
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToPattern(id)));
  }

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-5xl px-3 pb-16 pt-5 sm:px-6 sm:pt-10">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">Patterns Hub</h1>
          <p className="mt-1.5 text-sm leading-6 text-muted">
            {PATTERNS.length} patterns with memory hooks and copy-paste Python.
          </p>
        </header>

        <div role="tablist" aria-label="Patterns view" className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-border bg-surface p-1 sm:inline-grid">
          {(
            [
              ["cards", "All patterns"],
              ["symptoms", "If you see X…"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={cn("min-h-11 rounded-lg px-4 text-sm font-medium md:min-h-9", view === id ? "bg-hover text-fg" : "text-muted hover:text-fg")}
            >
              {label}
            </button>
          ))}
        </div>

        {view === "symptoms" ? (
          <SymptomFinder selected={selected} onSelect={setHash} onOpenPattern={openCard} />
        ) : (
          <>
            <label className="relative mb-2 block">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
              <input
                id="problem-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search patterns…"
                aria-label="Search patterns"
                className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-3 text-base text-fg outline-none placeholder:text-subtle focus:border-accent/60 md:text-sm"
              />
            </label>

            <div className="-mx-3 mb-4 flex gap-2 overflow-x-auto px-3 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by group">
              {[{ id: "all" as const, name: "All" }, ...PATTERN_GROUPS].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={group === g.id}
                  onClick={() => setGroup(g.id)}
                  className={cn(
                    "min-h-11 shrink-0 rounded-full border px-4 text-xs font-medium md:min-h-8",
                    group === g.id ? "border-accent/60 bg-accent-soft text-fg" : "border-border text-muted hover:text-fg",
                  )}
                >
                  {g.name}
                </button>
              ))}
            </div>

            {visible.length === 0 && (
              <p className="rounded-xl border border-dashed border-border-strong p-8 text-center text-sm text-muted">No pattern matches. Clear the search or pick “All”.</p>
            )}

            <div className="space-y-7">
              {PATTERN_GROUPS.map((g) => {
                const items = visible.filter((p) => p.group === g.id);
                if (items.length === 0) return null;
                return (
                  <section key={g.id} aria-labelledby={`group-${g.id}`}>
                    <h2 id={`group-${g.id}`} className="text-sm font-semibold uppercase tracking-wider text-fg">{g.name}</h2>
                    <p className="mb-2.5 text-xs text-muted">{g.blurb}</p>
                    <div className="space-y-2.5">
                      {g.id === "graphs" && !query && <GraphDeepDive />}
                      {items.map((p) => (
                        <PatternCard key={p.id} pattern={p} open={isOpen(p.id)} onToggle={() => setOverrides((o) => ({ ...o, [p.id]: !isOpen(p.id) }))} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
