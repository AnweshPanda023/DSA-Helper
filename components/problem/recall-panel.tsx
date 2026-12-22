"use client";

import { useState } from "react";
import type { ProblemContent } from "@/data/types";
import { cn } from "@/lib/utils";
import { BrainIcon, CheckIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

type Grade = "got" | "missed" | null;

const FIELDS = [
  {
    key: "patternName",
    title: "Pattern name",
    prompt: "Which pattern / technique does this problem use?",
    placeholder: "e.g. Sliding window, Monotonic stack…",
  },
  {
    key: "timeComplexity",
    title: "Time & space complexity",
    prompt: "What are the optimal time and space complexities?",
    placeholder: "e.g. O(n) time, O(1) space",
  },
  {
    key: "keyTrick",
    title: "The key trick",
    prompt: "In one sentence: what's the insight that unlocks the optimal solution?",
    placeholder: "Explain it like you're teaching a friend…",
  },
] as const;

function suggestion(score: number): { text: string; tone: string } {
  if (score === 3) return { text: "Nailed it — rate this Good or Easy.", tone: "text-mastered" };
  if (score === 2) return { text: "Close — Good or Hard is a fair rating.", tone: "text-medium" };
  if (score === 1) return { text: "Shaky — rate it Hard so it comes back soon.", tone: "text-struggled" };
  return { text: "Didn't stick — rate it Forgot and re-read the Intuition tab.", tone: "text-hard" };
}

export function RecallPanel({ recall, onExit }: { recall: ProblemContent["recall"]; onExit: () => void }) {
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const [grades, setGrades] = useState<Grade[]>([null, null, null]);

  const allGraded = grades.every((g) => g !== null);
  const score = grades.filter((g) => g === "got").length;

  const update = <T,>(arr: T[], i: number, v: T) => arr.map((x, idx) => (idx === i ? v : x));

  function reset() {
    setAnswers(["", "", ""]);
    setRevealed([false, false, false]);
    setGrades([null, null, null]);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent-soft p-4">
        <BrainIcon className="mt-0.5 shrink-0 text-accent" width={18} height={18} />
        <div className="flex-1 text-sm leading-6">
          <p className="font-medium text-fg">Active Recall mode</p>
          <p className="text-muted">
            The hints, code and explanations are hidden. Answer from memory first, then reveal and grade
            yourself honestly.
          </p>
        </div>
        <button onClick={onExit} className="shrink-0 text-xs text-muted underline-offset-2 hover:text-fg hover:underline">
          Exit
        </button>
      </div>

      {FIELDS.map((f, i) => {
        const answer = recall[f.key];
        return (
          <section key={f.key} className="rounded-xl border border-border bg-surface p-5">
            <div className="mb-1 flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-elevated text-[11px] font-semibold text-muted">
                {i + 1}
              </span>
              <h3 className="text-sm font-semibold tracking-tight">{f.title}</h3>
            </div>
            <p className="mb-3 pl-7 text-sm text-muted">{f.prompt}</p>

            <div className="pl-7">
              <textarea
                value={answers[i]}
                onChange={(e) => setAnswers((a) => update(a, i, e.target.value))}
                onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
                disabled={revealed[i]}
                rows={f.key === "keyTrick" ? 3 : 2}
                placeholder={f.placeholder}
                aria-label={f.title}
                className="w-full resize-y rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg outline-none placeholder:text-subtle focus:border-accent/60 disabled:opacity-70"
              />

              {!revealed[i] ? (
                <button
                  onClick={() => setRevealed((r) => update(r, i, true))}
                  className="mt-2.5 rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium text-fg transition hover:bg-hover"
                >
                  Reveal answer
                </button>
              ) : (
                <div className="animate-fade-in mt-3 space-y-3">
                  <div className="rounded-lg border border-mastered/25 bg-mastered/[0.06] px-3.5 py-3 text-[15px] leading-7">
                    <div className="mb-0.5 text-[11px] font-medium uppercase tracking-wider text-mastered">Answer</div>
                    <RichText text={answer} />
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted">Did you get it?</span>
                    {(["got", "missed"] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGrades((x) => update<Grade>(x, i, g))}
                        aria-pressed={grades[i] === g}
                        className={cn(
                          "flex items-center gap-1 rounded-md border px-2.5 py-1 font-medium transition",
                          grades[i] === g
                            ? g === "got"
                              ? "border-mastered/50 bg-mastered/15 text-mastered"
                              : "border-hard/50 bg-hard/15 text-hard"
                            : "border-border text-muted hover:border-border-strong hover:text-fg",
                        )}
                      >
                        {g === "got" && <CheckIcon width={12} height={12} />}
                        {g === "got" ? "Got it" : "Missed"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <div className="flex items-center justify-between gap-3">
        {allGraded ? (
          <div className="animate-fade-in rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm">
            <span className="font-semibold">{score}/3 recalled.</span>{" "}
            <span className={suggestion(score).tone}>{suggestion(score).text}</span>
          </div>
        ) : (
          <button
            onClick={() => setRevealed([true, true, true])}
            className="text-xs text-muted underline-offset-2 hover:text-fg hover:underline"
          >
            Reveal all answers
          </button>
        )}
        <button
          onClick={reset}
          className="rounded-md border border-border px-3 py-1.5 text-xs text-muted transition hover:border-border-strong hover:text-fg"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
