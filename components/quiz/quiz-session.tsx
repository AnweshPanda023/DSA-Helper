"use client";

import { useState } from "react";
import { recordAnswer } from "@/lib/quiz-store";
import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types/dsa";
import { CodeBlock } from "../ui/code-block";
import { RichText } from "../ui/rich-text";

/** A question plus the shuffled display order of its options (index 0 is correct). */
export type SessionQuestion = QuizQuestion & { order: number[] };

export interface SessionResult {
  score: number;
  total: number;
  missed: QuizQuestion[];
}

interface Props {
  title: string;
  questions: SessionQuestion[];
  onFinish: (result: SessionResult) => void;
  onQuit: () => void;
}

export function QuizSession({ title, questions, onFinish, onQuit }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [missed, setMissed] = useState<QuizQuestion[]>([]);
  const q = questions[index];
  const answered = picked !== null;
  const last = index === questions.length - 1;

  function pick(option: number) {
    if (answered) return;
    setPicked(option);
    recordAnswer(option === 0);
    if (option !== 0) setMissed((m) => [...m, q]);
  }

  function next() {
    if (last) {
      onFinish({ score: questions.length - missed.length, total: questions.length, missed });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <section aria-label={title}>
      <div className="flex items-center justify-between gap-3 text-xs text-muted">
        <span>{title} · {index + 1}/{questions.length}</span>
        <button type="button" onClick={onQuit} className="min-h-11 px-2 underline underline-offset-2 md:min-h-8">Quit</button>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-elevated" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index + (answered ? 1 : 0)}>
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div key={q.id} className="animate-fade-in space-y-3">
        <p className="text-[17px] font-medium leading-7 text-fg">
          <RichText text={q.prompt} />
        </p>
        {q.code && <CodeBlock code={q.code} title="python" lineNumbers={false} />}

        <ul className="space-y-2">
          {q.order.map((option) => {
            const { text, why } = q.options[option];
            const correct = option === 0;
            const chosen = picked === option;
            return (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => pick(option)}
                  aria-disabled={answered}
                  className={cn(
                    "min-h-14 w-full rounded-xl border px-4 py-3 text-left transition",
                    !answered && "border-border-strong bg-surface hover:border-accent/60 active:scale-[0.98]",
                    answered && correct && "border-mastered/60 bg-mastered/10",
                    answered && chosen && !correct && "border-hard/60 bg-hard/10",
                    answered && !correct && !chosen && "border-border bg-surface/40",
                  )}
                >
                  <span className="flex items-start justify-between gap-3 text-sm font-medium text-fg">
                    <span>{text}</span>
                    {answered && (correct || chosen) && (
                      <span className={cn("shrink-0 text-xs", correct ? "text-mastered" : "text-hard")}>
                        {correct ? "✓ Correct" : "✗ Your pick"}
                      </span>
                    )}
                  </span>
                  {answered && <span className="mt-1 block text-[13px] leading-5 text-muted">{why}</span>}
                </button>
              </li>
            );
          })}
        </ul>

        {answered && (
          <div className="sticky bottom-(--bottom-nav) -mx-3 space-y-2 border-t border-border bg-bg/95 px-3 py-3 backdrop-blur" role="status">
            <p className="text-sm leading-5">
              <span className={cn("font-semibold", picked === 0 ? "text-mastered" : "text-hard")}>{picked === 0 ? "Nice! " : "Not quite. "}</span>
              <span className="text-muted">{q.takeaway}</span>
            </p>
            <button type="button" onClick={next} className="min-h-12 w-full rounded-xl bg-accent text-sm font-semibold text-white hover:brightness-110">
              {last ? "See results" : "Continue"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
