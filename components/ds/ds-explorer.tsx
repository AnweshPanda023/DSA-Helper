"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DATA_STRUCTURES } from "@/data/data-structures";
import { PATTERNS } from "@/data/patterns";
import { matchProblems } from "@/lib/linked-problems";
import { getStatus } from "@/lib/progress/selectors";
import { useProgress } from "@/lib/progress/store";
import { useHash } from "@/lib/use-hash";
import { cn, isTypingTarget } from "@/lib/utils";
import type { DataStructure, MemoryLayout } from "@/types/dsa";
import { useProblems } from "../problems-provider";
import { DifficultyBadge, Kbd, StatusBadge } from "../ui/badges";
import { CodeBlock } from "../ui/code-block";
import { BoltIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ComplexityTable } from "./complexity-table";
import { OperationSteps } from "./operation-steps";
import { VisualDiagram } from "../visuals/diagrams";

const LAYOUT_LABEL: Record<MemoryLayout, { label: string; style: string; dot: string }> = {
  contiguous: { label: "Contiguous memory", style: "text-sky-300 border-sky-400/25 bg-sky-400/10", dot: "bg-sky-400" },
  pointers: { label: "Pointers / nodes", style: "text-fuchsia-300 border-fuchsia-400/25 bg-fuchsia-400/10", dot: "bg-fuchsia-400" },
  hybrid: { label: "Array + pointers", style: "text-teal-300 border-teal-400/25 bg-teal-400/10", dot: "bg-teal-400" },
};

type CodeTab = "scratch" | "stdlib";

/** Linked problems shown before "Show all": pinned ones come first, so these are the best matches. */
const PREVIEW_COUNT = 8;

export function DsExplorer() {
  const [hash, setHash] = useHash();
  const [tab, setTab] = useState<CodeTab>("scratch");

  const index = Math.max(0, DATA_STRUCTURES.findIndex((d) => d.id === hash));
  const ds = DATA_STRUCTURES[index];

  // j / k move through the structures, 1 / 2 switch the code tab.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      if (e.key === "j") setHash(DATA_STRUCTURES[Math.min(index + 1, DATA_STRUCTURES.length - 1)].id);
      else if (e.key === "k") setHash(DATA_STRUCTURES[Math.max(index - 1, 0)].id);
      else if (e.key === "1") setTab("scratch");
      else if (e.key === "2") setTab("stdlib");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, setHash]);

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">Encyclopedia</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Data structures, in English and code</h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Pick a structure for its mental model, memory layout, complexity table, interview signals, a from-scratch
            Python class, the standard-library cheatsheet, and matching practice problems.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <nav aria-label="Data structures" className="min-w-0 lg:sticky lg:top-20 lg:self-start">
            <ol className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0 lg:pb-0">
              {DATA_STRUCTURES.map((d, i) => {
                const active = d.id === ds.id;
                return (
                  <li key={d.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setHash(d.id)}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "flex w-full items-center gap-3 whitespace-nowrap min-h-11 rounded-lg border px-3 py-2 text-left text-sm transition lg:min-h-0 lg:whitespace-normal",
                        active
                          ? "border-accent/40 bg-accent-soft text-fg"
                          : "border-transparent text-muted hover:bg-hover hover:text-fg",
                      )}
                    >
                      <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 font-medium">{d.name}</span>
                      <span
                        className={cn("hidden h-1.5 w-1.5 shrink-0 rounded-full lg:block", LAYOUT_LABEL[d.mentalModel.memoryLayout].dot)}
                        title={LAYOUT_LABEL[d.mentalModel.memoryLayout].label}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 hidden items-center gap-2 px-3 text-[11px] text-subtle lg:flex">
              <Kbd>j</Kbd>
              <Kbd>k</Kbd> switch · <Kbd>1</Kbd>
              <Kbd>2</Kbd> code tab
            </p>
          </nav>

          {/* key remounts the panel so scroll-sensitive children (code) reset per structure */}
          <DsDetail key={ds.id} ds={ds} tab={tab} onTab={setTab} />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ index, children, aside }: { index: number; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-muted">
        <span className="font-mono text-[11px] text-accent">{String(index).padStart(2, "0")}</span>
        {children}
      </h2>
      {aside}
    </div>
  );
}

function DsDetail({ ds, tab, onTab }: { ds: DataStructure; tab: CodeTab; onTab: (t: CodeTab) => void }) {
  const layout = LAYOUT_LABEL[ds.mentalModel.memoryLayout];
  const usedBy = PATTERNS.filter((p) => p.dataStructures.includes(ds.id));

  return (
    <article className="animate-fade-in min-w-0 space-y-10">
      <header>
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-2xl font-semibold tracking-tight">{ds.name}</h2>
          <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", layout.style)}>
            <span className={cn("h-1.5 w-1.5 rounded-full", layout.dot)} />
            {layout.label}
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-base leading-7 text-muted">{ds.tagline}</p>
      </header>

      {/* 1. Mental model */}
      <section aria-labelledby="mental-model">
        <SectionTitle index={1}>
          <span id="mental-model">Plain-English mental model</span>
        </SectionTitle>
        <div className="space-y-4 rounded-xl border border-border bg-surface/60 p-5">
          <div className="border-l-2 border-accent pl-4">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-accent">Real-world analogy</p>
            <p className="leading-7 text-fg/90">{ds.mentalModel.analogy}</p>
          </div>
          <div>
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-subtle">How it sits in memory</p>
            <p className="leading-7 text-muted">
              <RichText text={ds.mentalModel.memoryExplanation} />
            </p>
          </div>
          <VisualDiagram id={ds.visualId} />
          {ds.mentalModel.diagram && (
            <pre className="overflow-x-auto rounded-lg border border-border bg-bg p-4 font-mono text-[12.5px] leading-5 text-[#b6bcc8]" tabIndex={0}>
              {ds.mentalModel.diagram}
            </pre>
          )}
        </div>
      </section>

      <section>
        <SectionTitle index={2}>How core operations work</SectionTitle>
        <OperationSteps operations={ds.operationSteps} />
      </section>

      {/* 3. Complexity */}
      <section>
        <SectionTitle index={3}>Complexity cheat sheet</SectionTitle>
        <ComplexityTable rows={ds.complexity} note={ds.complexityNote} />
      </section>

      {/* 4. When to reach for it */}
      <section>
        <SectionTitle index={4}>Trigger keywords</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ds.signals.map((s) => (
            <li key={s.keyword} className="rounded-xl border border-border bg-surface/60 p-4">
              <p className="flex items-start gap-2 text-sm font-medium text-fg">
                <BoltIcon width={14} height={14} className="mt-1 shrink-0 text-accent" />
                <span>{s.keyword}</span>
              </p>
              <p className="mt-1.5 pl-6 text-sm leading-6 text-muted">
                <RichText text={s.why} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Dual code view */}
      <section>
        <SectionTitle
          index={5}
          aside={
            <div role="tablist" aria-label="Code view" className="flex rounded-lg border border-border bg-surface p-0.5 text-xs">
              {(
                [
                  ["scratch", "From scratch", "1"],
                  ["stdlib", "Interview stdlib", "2"],
                ] as const
              ).map(([id, label, key]) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={tab === id}
                  onClick={() => onTab(id)}
                  className={cn(
                    "flex min-h-11 items-center gap-1.5 rounded-md px-3 font-medium transition md:min-h-8",
                    tab === id ? "bg-hover text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {label}
                  <Kbd className="hidden sm:inline-flex">{key}</Kbd>
                </button>
              ))}
            </div>
          }
        >
          Code
        </SectionTitle>

        {tab === "scratch" ? (
          <div role="tabpanel" className="space-y-5">
            {ds.implementation.map((sample) => (
              <div key={sample.title}>
                <h3 className="mb-1 text-sm font-medium text-fg">{sample.title}</h3>
                {sample.description && (
                  <p className="mb-2.5 text-sm leading-6 text-muted">
                    <RichText text={sample.description} />
                  </p>
                )}
                <CodeBlock code={sample.code} title="python" />
              </div>
            ))}
          </div>
        ) : (
          <div role="tabpanel" className="space-y-5">
            {ds.stdlib.samples.map((sample) => (
              <div key={sample.title}>
                <h3 className="mb-1 text-sm font-medium text-fg">{sample.title}</h3>
                {sample.description && (
                  <p className="mb-2.5 text-sm leading-6 text-muted">
                    <RichText text={sample.description} />
                  </p>
                )}
                <CodeBlock code={sample.code} title="python" />
              </div>
            ))}
            <div>
              <h3 className="mb-2.5 text-sm font-medium text-medium">Common gotchas</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {ds.stdlib.gotchas.map((g) => (
                  <li key={g.title} className="rounded-xl border border-medium/20 bg-medium/5 p-4">
                    <p className="text-sm font-medium text-fg">{g.title}</p>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      <RichText text={g.detail} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* 5. Linked problems */}
      <LinkedProblems ds={ds} />

      {/* 6. Patterns that use it */}
      {usedBy.length > 0 && (
        <section>
          <SectionTitle index={7}>Patterns that use it</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {usedBy.map((p) => (
              <Link
                key={p.id}
                href={`/patterns#${p.id}`}
                className="rounded-lg border border-border bg-surface/60 px-3 py-2 text-sm text-muted transition hover:border-accent/50 hover:text-fg"
              >
                {p.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function LinkedProblems({ ds }: { ds: DataStructure }) {
  const { problems } = useProblems();
  const { data, hydrated } = useProgress();
  const [showAll, setShowAll] = useState(false);
  const allMatches = useMemo(() => matchProblems(ds.problemMatch, problems), [ds, problems]);
  const matches = showAll ? allMatches : allMatches.slice(0, PREVIEW_COUNT);

  return (
    <section>
      <SectionTitle
        index={6}
        aside={<span className="text-xs text-subtle">{allMatches.length} problems</span>}
      >
        Practice problems
      </SectionTitle>
      {allMatches.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface/60 p-4 text-sm text-muted">
          No problems in the registry match this structure yet.
        </p>
      ) : (
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {matches.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/problems/${p.slug}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface/60 px-3.5 py-2.5 text-sm transition hover:border-border-strong hover:bg-hover/50"
              >
                <span className="min-w-0 truncate text-fg">
                  {p.title}
                  {p.hasContent && <span className="ml-1.5 text-accent">●</span>}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <DifficultyBadge difficulty={p.difficulty} />
                  {hydrated && <StatusBadge status={getStatus(data.problems[p.slug])} />}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {allMatches.length > PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 min-h-11 rounded-lg border border-border px-3 py-1.5 md:min-h-0 text-xs font-medium text-muted transition hover:border-border-strong hover:text-fg"
        >
          {showAll ? "Show fewer" : `Show all ${allMatches.length}`}
        </button>
      )}
    </section>
  );
}
