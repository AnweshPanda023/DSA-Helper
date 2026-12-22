"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES } from "@/data/categories";
import type { CategoryId } from "@/data/types";
import { todayKey } from "@/lib/date";
import { computeStats, getStatus, isProblemDue } from "@/lib/progress/selectors";
import { useProgress } from "@/lib/progress/store";
import { isTypingTarget } from "@/lib/utils";
import { useProblems } from "../problems-provider";
import { ProgressBar } from "../ui/progress-bar";
import { CategorySection } from "./category-section";
import { DailyReview } from "./daily-review";
import { DataMenu } from "./data-menu";
import { DEFAULT_FILTERS, FilterBar, filtersActive, type Filters } from "./filter-bar";
import { ProblemRow } from "./problem-row";

function StatTile({ label, value, tone }: { label: string; value: number | string; tone: string }) {
  return (
    <div className="rounded-lg border border-border bg-bg/50 px-3.5 py-3">
      <div className={`text-2xl font-semibold tabular-nums tracking-tight ${tone}`}>{value}</div>
      <div className="mt-0.5 text-xs text-muted">{label}</div>
    </div>
  );
}

export function Dashboard() {
  const { problems } = useProblems();
  const { data, hydrated } = useProgress();
  const today = todayKey();

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  // Categories with authored lessons start open; the rest start collapsed.
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CATEGORIES.map((c) => [c.id, problems.some((p) => p.category === c.id && p.hasContent)])),
  );

  const overall = useMemo(() => computeStats(problems, data, today), [problems, data, today]);

  const byCategory = useMemo(() => {
    const map = new Map<CategoryId, typeof problems>();
    for (const c of CATEGORIES) map.set(c.id, []);
    for (const p of problems) map.get(p.category)!.push(p);
    return map;
  }, [problems]);

  const active = filtersActive(filters);
  const q = filters.query.trim().toLowerCase();

  const visibleByCategory = useMemo(() => {
    const result = new Map<CategoryId, typeof problems>();
    for (const [id, list] of byCategory) {
      result.set(
        id,
        list.filter((p) => {
          const progress = data.problems[p.slug];
          if (filters.difficulty !== "all" && p.difficulty !== filters.difficulty) return false;
          if (filters.status !== "all" && getStatus(progress) !== filters.status) return false;
          if (filters.dueOnly && !isProblemDue(progress, today)) return false;
          if (filters.lessonsOnly && !p.hasContent) return false;
          if (q && !`${p.title} ${p.leetcodeId}`.toLowerCase().includes(q)) return false;
          return true;
        }),
      );
    }
    return result;
  }, [byCategory, data, filters, q, today]);

  const resultCount = useMemo(
    () => Array.from(visibleByCategory.values()).reduce((n, l) => n + l.length, 0),
    [visibleByCategory],
  );

  // j / k to move focus through visible problem rows
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== "j" && e.key !== "k") || e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-problem-row]"));
      if (rows.length === 0) return;
      e.preventDefault();
      const current = rows.indexOf(document.activeElement as HTMLElement);
      const next = e.key === "j" ? Math.min(current + 1, rows.length - 1) : Math.max(current - 1, 0);
      const target = rows[current === -1 ? 0 : next];
      target.focus();
      target.scrollIntoView({ block: "center", behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const setAll = (value: boolean) => setOpen(Object.fromEntries(CATEGORIES.map((c) => [c.id, value])));
  const overallPct = overall.total ? Math.round((overall.mastered / overall.total) * 100) : 0;

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">NeetCode 150</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Master the patterns,
            <br />
            <span className="text-muted">not the solutions.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Every category starts with the clue that should trigger it. Struggle with hints, learn the mental
            shift, then lock it in with spaced repetition and active recall.
          </p>
        </header>

        <div className="mb-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <DailyReview />

          <section className="rounded-xl border border-border bg-surface/60 p-5" aria-label="Overall progress">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-[15px] font-semibold tracking-tight">Overall mastery</h2>
              <span className="text-2xl font-semibold tabular-nums">{hydrated ? overallPct : 0}%</span>
            </div>
            <ProgressBar
              total={overall.total}
              mastered={overall.mastered}
              struggled={overall.struggled}
              height="md"
              label="Overall mastery"
            />
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <StatTile label="Mastered" value={overall.mastered} tone="text-mastered" />
              <StatTile label="Struggled" value={overall.struggled} tone="text-struggled" />
              <StatTile label="Unseen" value={overall.unseen} tone="text-muted" />
            </div>
            <p className="mt-3 text-xs text-subtle">
              Mastered = last rating Good/Easy · Struggled = last rating Forgot/Hard
            </p>
          </section>
        </div>

        <FilterBar
          filters={filters}
          onChange={setFilters}
          dueCount={overall.due}
          resultCount={resultCount}
          onExpandAll={() => setAll(true)}
          onCollapseAll={() => setAll(false)}
        />

        <div className="mt-5 space-y-3">
          {CATEGORIES.map((category) => {
            const all = byCategory.get(category.id)!;
            const visible = visibleByCategory.get(category.id)!;
            if (active && visible.length === 0) return null;
            const stats = computeStats(all, data, today);
            const isOpen = active ? true : open[category.id];
            return (
              <CategorySection
                key={category.id}
                category={category}
                stats={stats}
                visibleCount={visible.length}
                lessons={all.filter((p) => p.hasContent).length}
                open={isOpen}
                onToggle={() => setOpen((o) => ({ ...o, [category.id]: !o[category.id] }))}
              >
                {visible.map((p) => {
                  const progress = data.problems[p.slug];
                  return (
                    <ProblemRow
                      key={p.slug}
                      problem={p}
                      status={getStatus(progress)}
                      due={isProblemDue(progress, today)}
                      dueDate={progress?.dueDate ?? null}
                      lastRating={progress?.lastRating ?? null}
                      today={today}
                    />
                  );
                })}
              </CategorySection>
            );
          })}
          {active && resultCount === 0 && (
            <div className="rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted">
              No problems match these filters.
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <DataMenu />
        </div>
      </div>
    </div>
  );
}
