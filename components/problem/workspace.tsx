"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Category, Problem, ProblemMeta } from "@/data/types";
import { useDueQueue } from "@/lib/progress/hooks";
import { getStatus } from "@/lib/progress/selectors";
import { useProgress } from "@/lib/progress/store";
import { cn, isTypingTarget } from "@/lib/utils";
import { DifficultyBadge, Kbd, StatusBadge, TriggerBadge } from "../ui/badges";
import { ArrowLeftIcon, ArrowRightIcon, BrainIcon, ExternalIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ConnectionsPanel, type ResolvedConnection } from "./connections-panel";
import { HintsPanel } from "./hints-panel";
import { IntuitionPanel } from "./intuition-panel";
import { NotesPanel } from "./notes-panel";
import { PitfallsPanel } from "./pitfalls-panel";
import { PseudocodePanel } from "./pseudocode-panel";
import { RatingPanel } from "./rating-panel";
import { RecallPanel } from "./recall-panel";
import { SolutionPanel } from "./solution-panel";
import { StubPanel } from "./stub-panel";

const TABS = [
  { id: "hints", label: "Hints" },
  { id: "intuition", label: "Aha! & Intuition" },
  { id: "pseudocode", label: "Pseudocode" },
  { id: "solution", label: "Python" },
  { id: "pitfalls", label: "Pitfalls" },
  { id: "patterns", label: "Pattern Links" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface Props {
  problem: Problem;
  category: Category;
  leetcodeUrl: string;
  connections: ResolvedConnection[];
  prev?: ProblemMeta;
  next?: ProblemMeta;
}

export function ProblemWorkspace({ problem, category, leetcodeUrl, connections, prev, next }: Props) {
  const router = useRouter();
  const search = useSearchParams();
  const reviewMode = search.get("review") === "1";
  const content = problem.content;

  const { data, hydrated } = useProgress();
  const { queue } = useDueQueue();
  const progress = data.problems[problem.slug];

  const [tab, setTab] = useState<TabId>("hints");
  const [recall, setRecall] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [solutionRevealed, setSolutionRevealed] = useState(false);

  // Keyboard shortcuts for this page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || isTypingTarget(e.target)) return;

      if (e.key === "[" && prev) router.push(`/problems/${prev.slug}`);
      else if (e.key === "]" && next) router.push(`/problems/${next.slug}`);

      if (!content) return;
      if (e.key === "r") {
        setRecall((v) => !v);
      } else if (!recall) {
        const n = Number(e.key);
        if (n >= 1 && n <= TABS.length) setTab(TABS[n - 1].id);
        else if (e.key === "h") {
          setTab("hints");
          setHintsRevealed((c) => Math.min(c + 1, 3));
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [content, recall, prev, next, router]);

  function handleRated() {
    if (!reviewMode) return;
    // Advance to the next due problem (excluding this one), else return to the dashboard.
    const nextDue = queue.find((q) => q.problem.slug !== problem.slug);
    router.push(nextDue ? `/problems/${nextDue.problem.slug}?review=1` : "/#daily-review");
  }

  function onTabKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex = (index + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[nextIndex].id);
    document.getElementById(`tab-${TABS[nextIndex].id}`)?.focus();
  }

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        {/* Breadcrumb */}
        <nav className="mb-5 flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="flex items-center gap-1.5 hover:text-fg">
            <ArrowLeftIcon width={14} height={14} /> Dashboard
          </Link>
          <span className="text-subtle">/</span>
          <Link href={`/#cat-${category.id}`} className="hover:text-fg">
            {category.name}
          </Link>
        </nav>

        {reviewMode && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-soft px-4 py-2.5 text-sm text-[#d8d2ff]">
            <BrainIcon width={16} height={16} />
            Review session · {queue.length} left in the queue. Try Active Recall first, then rate.
          </div>
        )}

        {/* Header */}
        <header className="mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-semibold tracking-tight">{problem.title}</h1>
            <DifficultyBadge difficulty={problem.difficulty} className="text-xs" />
            {hydrated && <StatusBadge status={getStatus(progress)} className="text-xs" />}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="font-mono text-xs text-subtle">LeetCode #{problem.leetcodeId}</span>
            <TriggerBadge text={category.trigger} />
            <a
              href={leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs hover:text-fg"
            >
              Open on LeetCode <ExternalIcon width={12} height={12} />
            </a>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* ---------------------------- Main column ---------------------------- */}
          <div className="min-w-0 space-y-6">
            {content && (
              <section className="rounded-xl border border-border bg-surface p-5" aria-label="Problem statement">
                <p className="text-[15px] leading-7 text-fg/90">
                  <RichText text={content.statement} />
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {content.examples.map((ex, i) => (
                    <div key={i} className="rounded-lg border border-border bg-bg/60 p-3 font-mono text-xs leading-5">
                      <div>
                        <span className="text-subtle">in&nbsp; </span>
                        {ex.input}
                      </div>
                      <div>
                        <span className="text-subtle">out </span>
                        <span className="text-mastered">{ex.output}</span>
                      </div>
                      {ex.note && <div className="mt-1 font-sans text-[11px] text-muted">{ex.note}</div>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {!content && (
              <StubPanel
                category={category}
                leetcodeUrl={leetcodeUrl}
                categoryFile={`data/problems/${category.id}.ts`}
              />
            )}

            {content && (
              <>
                {/* Mode switch */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {recall ? (
                    <p className="text-sm text-muted">Test yourself — nothing below is visible until you reveal it.</p>
                  ) : (
                    <div
                      role="tablist"
                      aria-label="Problem sections"
                      className="-mb-px flex max-w-full gap-1 overflow-x-auto rounded-lg border border-border bg-surface p-1"
                    >
                      {TABS.map((t, i) => (
                        <button
                          key={t.id}
                          id={`tab-${t.id}`}
                          role="tab"
                          aria-selected={tab === t.id}
                          aria-controls={`panel-${t.id}`}
                          tabIndex={tab === t.id ? 0 : -1}
                          onClick={() => setTab(t.id)}
                          onKeyDown={(e) => onTabKeyDown(e, i)}
                          className={cn(
                            "flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
                            tab === t.id ? "bg-hover text-fg shadow-sm" : "text-muted hover:text-fg",
                          )}
                        >
                          {t.label}
                          <Kbd className="hidden opacity-60 md:inline-flex">{i + 1}</Kbd>
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setRecall((v) => !v)}
                    aria-pressed={recall}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition",
                      recall
                        ? "border-accent/60 bg-accent-soft text-fg"
                        : "border-border text-muted hover:border-border-strong hover:text-fg",
                    )}
                  >
                    <BrainIcon width={15} height={15} />
                    Active Recall
                    <span
                      className={cn(
                        "relative h-4 w-7 rounded-full transition-colors",
                        recall ? "bg-accent" : "bg-border-strong",
                      )}
                      aria-hidden
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all",
                          recall ? "left-3.5" : "left-0.5",
                        )}
                      />
                    </span>
                    <Kbd>R</Kbd>
                  </button>
                </div>

                {/* Panels */}
                <div
                  key={recall ? "recall" : tab}
                  role={recall ? undefined : "tabpanel"}
                  id={recall ? undefined : `panel-${tab}`}
                  aria-labelledby={recall ? undefined : `tab-${tab}`}
                  className="animate-fade-in"
                >
                  {recall ? (
                    <RecallPanel recall={content.recall} onExit={() => setRecall(false)} />
                  ) : tab === "hints" ? (
                    <HintsPanel
                      hints={content.hints}
                      revealed={hintsRevealed}
                      onReveal={() => setHintsRevealed((c) => Math.min(c + 1, 3))}
                    />
                  ) : tab === "intuition" ? (
                    <IntuitionPanel intuition={content.intuition} />
                  ) : tab === "pseudocode" ? (
                    <PseudocodePanel steps={content.pseudocode} />
                  ) : tab === "solution" ? (
                    <SolutionPanel
                      solution={content.solution}
                      revealed={solutionRevealed}
                      onReveal={() => setSolutionRevealed(true)}
                    />
                  ) : tab === "pitfalls" ? (
                    <PitfallsPanel pitfalls={content.pitfalls} />
                  ) : (
                    <ConnectionsPanel connections={connections} patternName={content.patternName} />
                  )}
                </div>
              </>
            )}
          </div>

          {/* ---------------------------- Sidebar ---------------------------- */}
          <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-border bg-surface p-4">
              <RatingPanel slug={problem.slug} reviewMode={reviewMode} onRated={handleRated} />
            </div>

            <div className="rounded-xl border border-border bg-surface p-4">
              {/* Remount when storage hydrates so the textarea picks up saved notes */}
              <NotesPanel key={`${problem.slug}-${hydrated}`} slug={problem.slug} initial={progress?.notes ?? ""} />
            </div>

            <div className="flex items-center justify-between gap-2 text-sm">
              {prev ? (
                <Link
                  href={`/problems/${prev.slug}`}
                  className="flex min-w-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-muted transition hover:border-border-strong hover:text-fg"
                  title={prev.title}
                >
                  <ArrowLeftIcon width={14} height={14} className="shrink-0" />
                  <Kbd>[</Kbd>
                  <span className="truncate">Prev</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/problems/${next.slug}`}
                  className="flex min-w-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-muted transition hover:border-border-strong hover:text-fg"
                  title={next.title}
                >
                  <span className="truncate">Next</span>
                  <Kbd>]</Kbd>
                  <ArrowRightIcon width={14} height={14} className="shrink-0" />
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
