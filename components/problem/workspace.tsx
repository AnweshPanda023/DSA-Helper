"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import type { Category, Problem, ProblemMeta } from "@/types/dsa";
import { useDueQueue } from "@/lib/progress/hooks";
import { getStatus } from "@/lib/progress/selectors";
import { useProgress } from "@/lib/progress/store";
import { cn, isTypingTarget } from "@/lib/utils";
import { DifficultyBadge, StatusBadge, TriggerBadge } from "../ui/badges";
import { ArrowLeftIcon, ArrowRightIcon, BoltIcon, BrainIcon, ExternalIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ConnectionsPanel, type ResolvedConnection } from "./connections-panel";
import { HintsPanel } from "./hints-panel";
import { NotesPanel } from "./notes-panel";
import { PitfallsPanel } from "./pitfalls-panel";
import { RatingBar } from "./rating-bar";
import { RecallPanel } from "./recall-panel";
import { SolutionPanel } from "./solution-panel";
import { StubPanel } from "./stub-panel";
import { ThinkingStep } from "./thinking-step";
import { DryRun } from "./dry-run";
import { VisualDiagram } from "../visuals/diagrams";
import { PATTERN_BY_ID } from "@/data/patterns";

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

  const [open, setOpen] = useState<Record<number, boolean>>({ 1: true });
  const [recall, setRecall] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);

  const toggle = (step: number) => setOpen((o) => ({ ...o, [step]: !o[step] }));

  function goTo(step: number) {
    setOpen((o) => ({ ...o, [step - 1]: false, [step]: true }));
    requestAnimationFrame(() => document.getElementById(`step-${step}`)?.scrollIntoView({ block: "start" }));
  }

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
        if (n >= 1 && n <= 4) setOpen((o) => ({ ...o, [n]: !o[n] }));
        else if (e.key === "h") {
          setOpen((o) => ({ ...o, 2: true }));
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

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-3xl px-3 pb-32 pt-4 sm:px-6 sm:pt-8">
        <nav className="mb-2 flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="flex min-h-11 items-center gap-1.5 hover:text-fg md:min-h-8">
            <ArrowLeftIcon width={14} height={14} /> Problems
          </Link>
          <span className="text-subtle">/</span>
          <Link href={`/#cat-${category.id}`} className="flex min-h-11 items-center truncate hover:text-fg md:min-h-8">
            {category.name}
          </Link>
        </nav>

        {reviewMode && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-soft px-3 py-2.5 text-sm text-[#d8d2ff]">
            <BrainIcon width={16} height={16} className="shrink-0" />
            Review session · {queue.length} left. Try Active Recall, then rate.
          </div>
        )}

        <header className="mb-4">
          <h1 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{problem.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <DifficultyBadge difficulty={problem.difficulty} className="text-xs" />
            {hydrated && <StatusBadge status={getStatus(progress)} className="text-xs" />}
            <span className="font-mono text-subtle">#{problem.leetcodeId}</span>
            <a href={leetcodeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center gap-1 hover:text-fg">
              LeetCode <ExternalIcon width={12} height={12} />
            </a>
          </div>
          <TriggerBadge text={category.trigger} className="mt-2" />
        </header>

        {!content ? (
          <StubPanel category={category} leetcodeUrl={leetcodeUrl} categoryFile={`data/problems/${category.id}.ts`} />
        ) : (
          <div className="space-y-3">
            <section className="rounded-xl border border-border bg-surface p-3.5 sm:p-5" aria-label="Problem statement">
              <p className="text-[15px] leading-7 text-fg/90">
                <RichText text={content.statement} />
              </p>
              <div className="mt-3 space-y-2">
                {content.examples.map((ex, i) => (
                  <div key={i} className="overflow-x-auto rounded-lg border border-border bg-bg/60 p-3 font-mono text-xs leading-5">
                    <div className="whitespace-nowrap">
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

            <button
              type="button"
              onClick={() => setRecall((v) => !v)}
              aria-pressed={recall}
              className={cn(
                "flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border text-sm font-medium transition",
                recall ? "border-accent/60 bg-accent-soft text-fg" : "border-border text-muted hover:text-fg",
              )}
            >
              <BrainIcon width={15} height={15} />
              {recall ? "Exit Active Recall" : "Active Recall: test yourself first"}
            </button>

            {recall ? (
              <RecallPanel recall={content.recall} onExit={() => setRecall(false)} />
            ) : (
              <>
                <ThinkingStep step={1} title="Visualize the brute force" summary="The naive way, and where it wastes work" open={!!open[1]} onToggle={() => toggle(1)} onNext={() => goTo(2)}>
                  <p className="overflow-x-auto whitespace-nowrap rounded-lg border border-border bg-bg/60 p-3 font-mono text-xs">
                    <span className="text-subtle">sample </span>
                    {content.walkthrough.sampleInput}
                  </p>
                  <ol className="space-y-2">
                    {content.walkthrough.steps.map((s, i) => (
                      <li key={i} className="flex gap-2.5 text-sm leading-6 text-fg/90">
                        <span className="font-mono text-xs leading-6 text-subtle">{i + 1}.</span>
                        <RichText text={s} />
                      </li>
                    ))}
                  </ol>
                  <pre className="overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-[12px] leading-5 text-[#b6bcc8]" tabIndex={0}>
                    {content.walkthrough.visual}
                  </pre>
                  <div className="rounded-lg border border-hard/30 bg-hard/5 p-3">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-hard">Bottleneck</p>
                    <p className="mt-1 text-sm leading-6 text-fg">
                      {content.walkthrough.bottleneck} → <span className="font-mono text-hard">{content.walkthrough.complexity}</span>
                    </p>
                  </div>
                </ThinkingStep>

                <ThinkingStep step={2} title="Pattern shift & memory trick" summary="Name it, hook it, then take hints" open={!!open[2]} onToggle={() => toggle(2)} onNext={() => goTo(3)}>
                  <div className="rounded-lg border border-accent/30 bg-accent-soft p-3.5">
                    <p className="flex items-start gap-2 text-[15px] font-semibold leading-6 text-fg">
                      <BoltIcon width={16} height={16} className="mt-1 shrink-0 text-accent" />
                      {content.mnemonic}
                    </p>
                    <Link href={`/patterns#${content.patternId}`} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm text-accent hover:underline md:min-h-8">
                      {content.patternName} <ArrowRightIcon width={13} height={13} />
                    </Link>
                  </div>
                  <VisualDiagram id={PATTERN_BY_ID[content.patternId].visualId} />
                  <HintsPanel hints={content.hints} revealed={hintsRevealed} onReveal={() => setHintsRevealed((c) => Math.min(c + 1, 3))} />
                  <Drawer title="Why this works (spoiler)">
                    <p className="text-sm leading-6 text-muted">
                      <RichText text={content.intuition.whyItFails} />
                    </p>
                    <p className="text-sm leading-6 text-fg">
                      <RichText text={content.intuition.aha} />
                    </p>
                    <p className="text-sm leading-6 text-muted">
                      <RichText text={content.intuition.mentalShift} />
                    </p>
                  </Drawer>
                </ThinkingStep>

                {content.dryRunInput && content.dryRunSteps && (
                  <DryRun key={problem.slug} input={content.dryRunInput} steps={content.dryRunSteps} />
                )}

                <ThinkingStep step={3} title="Think in pseudocode" summary="Plain English logic, no syntax" open={!!open[3]} onToggle={() => toggle(3)} onNext={() => goTo(4)}>
                  <ol className="space-y-2.5">
                    {content.pseudocode.map((s, i) => (
                      <li key={i} className="flex gap-3 rounded-lg border border-border bg-bg/60 p-3 text-sm leading-6">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent-soft font-mono text-xs font-semibold text-accent">{i + 1}</span>
                        <RichText text={s} />
                      </li>
                    ))}
                  </ol>
                </ThinkingStep>

                <ThinkingStep step={4} title="Implement in Python" summary="Comments like [3] point back to step 3’s list" open={!!open[4]} onToggle={() => toggle(4)}>
                  <SolutionPanel solution={content.solution} />
                  <h3 className="text-xs font-medium uppercase tracking-wider text-subtle">Common pitfalls</h3>
                  <PitfallsPanel pitfalls={content.pitfalls} />
                </ThinkingStep>

                <Drawer title="Related problems">
                  <ConnectionsPanel connections={connections} patternName={content.patternName} />
                </Drawer>
              </>
            )}
          </div>
        )}

        <div className="mt-3">
          <Drawer title="My notes">
            {/* Remount when storage hydrates so the textarea picks up saved notes */}
            <NotesPanel key={`${problem.slug}-${hydrated}`} slug={problem.slug} initial={progress?.notes ?? ""} />
          </Drawer>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 text-sm">
          {prev ? (
            <Link href={`/problems/${prev.slug}`} title={prev.title} className="flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-4 text-muted hover:text-fg">
              <ArrowLeftIcon width={14} height={14} /> Prev
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/problems/${next.slug}`} title={next.title} className="flex min-h-11 items-center gap-1.5 rounded-lg border border-border px-4 text-muted hover:text-fg">
              Next <ArrowRightIcon width={14} height={14} />
            </Link>
          )}
        </div>
      </div>

      <RatingBar slug={problem.slug} reviewMode={reviewMode} onRated={handleRated} />
    </div>
  );
}

function Drawer({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-xl border border-border bg-surface/40">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3.5 text-sm font-medium text-muted hover:text-fg">
        {title}
        <span className="text-subtle transition-transform group-open:rotate-90">›</span>
      </summary>
      <div className="space-y-3 border-t border-border p-3.5">{children}</div>
    </details>
  );
}
