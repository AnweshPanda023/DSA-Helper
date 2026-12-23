"use client";

import { useState } from "react";
import { PATTERN_GROUPS } from "@/data/patterns";
import { QUIZ_MODE_META, QUIZ_QUESTIONS } from "@/data/quizzes";
import { recordSession, resetQuizStats, useQuizStats } from "@/lib/quiz-store";
import { cn } from "@/lib/utils";
import { QUIZ_MODES, type PatternGroupId, type QuizMode } from "@/types/dsa";
import { QuizSession, type SessionQuestion, type SessionResult } from "./quiz-session";

const ROUND = 10;

function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Mode = QuizMode | "mixed";

export function QuizApp() {
  const stats = useQuizStats();
  const [category, setCategory] = useState<PatternGroupId | "all">("all");
  const [session, setSession] = useState<{ id: number; mode: Mode; questions: SessionQuestion[] } | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);

  const pool = QUIZ_QUESTIONS.filter((q) => category === "all" || q.category === category);
  const modeName = (m: Mode) => (m === "mixed" ? "Mixed round" : QUIZ_MODE_META[m].name);

  function begin(mode: Mode, questions: typeof QUIZ_QUESTIONS) {
    if (questions.length === 0) return;
    setResult(null);
    setSession((prev) => ({
      id: (prev?.id ?? 0) + 1,
      mode,
      questions: shuffle(questions)
        .slice(0, ROUND)
        .map((q) => ({ ...q, order: shuffle([0, 1, 2, 3]) })),
    }));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function finish(r: SessionResult) {
    if (!session) return;
    recordSession({ at: new Date().toISOString(), mode: session.mode, score: r.score, total: r.total });
    setResult(r);
  }

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-2xl px-3 pb-16 pt-5 sm:px-6 sm:pt-10">
        <header className="mb-4 flex items-end justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl">Quiz</h1>
          <p className="text-xs text-muted" aria-live="polite">
            Streak <strong className="text-base text-medium">{stats.streak}</strong> · Best <strong className="text-fg">{stats.best}</strong>
          </p>
        </header>

        {session && !result ? (
          <QuizSession key={session.id} title={modeName(session.mode)} questions={session.questions} onFinish={finish} onQuit={() => setSession(null)} />
        ) : result && session ? (
          <section className="animate-fade-in space-y-4" aria-label="Results">
            <div className="rounded-2xl border border-border-strong bg-surface p-6 text-center">
              <p className="text-xs uppercase tracking-wider text-subtle">{modeName(session.mode)}</p>
              <p className="mt-2 text-5xl font-semibold">
                {result.score}<span className="text-2xl text-muted">/{result.total}</span>
              </p>
              <p className="mt-2 text-sm text-muted">
                {result.score === result.total ? "Perfect round." : "Review the misses below, then retry them."}
              </p>
            </div>
            {result.missed.length > 0 && (
              <ul className="space-y-2">
                {result.missed.map((q) => (
                  <li key={q.id} className="rounded-xl border border-border bg-surface/60 p-3.5 text-sm leading-6">
                    <p className="text-fg">{q.prompt}</p>
                    <p className="mt-1 text-mastered">{q.options[0].text}</p>
                    <p className="text-muted">{q.takeaway}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="grid gap-2 sm:grid-cols-2">
              {result.missed.length > 0 && (
                <button type="button" onClick={() => begin(session.mode, result.missed)} className="min-h-12 rounded-xl bg-accent text-sm font-semibold text-white">
                  Retry {result.missed.length} missed
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSession(null);
                  setResult(null);
                }}
                className="min-h-12 rounded-xl border border-border-strong text-sm font-medium text-fg"
              >
                Back to modes
              </button>
            </div>
          </section>
        ) : (
          <div className="space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-subtle">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PatternGroupId | "all")}
                className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-fg md:text-sm"
              >
                <option value="all">All categories ({QUIZ_QUESTIONS.length})</option>
                {PATTERN_GROUPS.map((g) => {
                  const n = QUIZ_QUESTIONS.filter((q) => q.category === g.id).length;
                  return n > 0 ? (
                    <option key={g.id} value={g.id}>{g.name} ({n})</option>
                  ) : null;
                })}
              </select>
            </label>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {QUIZ_MODES.map((mode) => {
                const questions = pool.filter((q) => q.mode === mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    disabled={questions.length === 0}
                    onClick={() => begin(mode, questions)}
                    className="rounded-2xl border border-border bg-surface/70 p-4 text-left transition hover:border-accent/50 active:scale-[0.98] disabled:opacity-40"
                  >
                    <span className="block text-[15px] font-semibold text-fg">{QUIZ_MODE_META[mode].name}</span>
                    <span className="mt-1 block text-sm leading-5 text-muted">{QUIZ_MODE_META[mode].blurb}</span>
                    <span className="mt-2 block text-xs text-accent">
                      {questions.length === 0 ? "None in this category" : `${Math.min(ROUND, questions.length)} of ${questions.length} questions →`}
                    </span>
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={() => begin("mixed", pool)} className="min-h-12 w-full rounded-xl bg-accent text-sm font-semibold text-white hover:brightness-110">
              Start mixed round
            </button>

            <section aria-label="Score history">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-wider text-subtle">Score history</h2>
                {(stats.history.length > 0 || stats.best > 0) && (
                  <button
                    type="button"
                    onClick={() => window.confirm("Clear quiz streaks and history?") && resetQuizStats()}
                    className="min-h-11 text-xs text-subtle underline underline-offset-2 md:min-h-8"
                  >
                    Clear
                  </button>
                )}
              </div>
              {stats.history.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">Finish a round to see it here.</p>
              ) : (
                <ul className="divide-y divide-border rounded-xl border border-border bg-surface/60">
                  {stats.history.map((h) => (
                    <li key={h.at} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                      <span className="min-w-0 truncate text-muted">{modeName(h.mode)}</span>
                      <span className="shrink-0 text-xs text-subtle">{new Date(h.at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                      <span className={cn("w-12 shrink-0 text-right font-mono", h.score / h.total >= 0.7 ? "text-mastered" : "text-struggled")}>
                        {h.score}/{h.total}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
