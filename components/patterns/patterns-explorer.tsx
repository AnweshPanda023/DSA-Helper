"use client";

import { useState } from "react";
import { PATTERNS } from "@/data/patterns";
import { useHash } from "@/lib/use-hash";
import { cn } from "@/lib/utils";
import { SymptomFinder } from "./symptom-finder";
import { TemplateLibrary } from "./template-library";

type View = "symptoms" | "templates";

const VIEWS: { id: View; label: string; hint: string }[] = [
  { id: "symptoms", label: "If you see X → try Y", hint: "Decision tree" },
  { id: "templates", label: "Code templates", hint: "Python skeletons" },
];

export function PatternsExplorer() {
  const [view, setView] = useState<View>("symptoms");
  const [hash, setHash] = useHash();
  const selected = PATTERNS.find((p) => p.id === hash) ?? null;

  function openTemplates(id: string) {
    setHash(id);
    setView("templates");
    // The template card mounts on the next paint; scroll once it exists.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.getElementById(`tpl-${id}`)?.scrollIntoView({ block: "start", behavior: "smooth" })),
    );
  }

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">Cheat sheet</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Recognise the pattern, then reach for the template</h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Match the wording of a problem to a technique, then copy a skeleton and fill in only the lines that change.
          </p>
        </header>

        <div role="tablist" aria-label="Patterns view" className="mb-6 inline-flex rounded-xl border border-border bg-surface p-1">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              role="tab"
              type="button"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition",
                view === v.id ? "bg-hover text-fg" : "text-muted hover:text-fg",
              )}
            >
              {v.label}
              <span className="ml-2 hidden text-xs font-normal text-subtle sm:inline">{v.hint}</span>
            </button>
          ))}
        </div>

        {view === "symptoms" ? (
          <SymptomFinder selected={selected} onSelect={setHash} onOpenTemplates={openTemplates} />
        ) : (
          <TemplateLibrary focusId={selected?.id ?? ""} />
        )}
      </div>
    </div>
  );
}
