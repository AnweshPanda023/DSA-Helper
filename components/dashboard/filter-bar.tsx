"use client";

import type { Difficulty } from "@/types/dsa";
import type { Status } from "@/lib/srs";
import { cn } from "@/lib/utils";
import { Kbd } from "../ui/badges";
import { SearchIcon } from "../ui/icons";

export interface Filters {
  difficulty: Difficulty | "all";
  status: Status | "all";
  dueOnly: boolean;
  lessonsOnly: boolean;
  query: string;
}

export const DEFAULT_FILTERS: Filters = {
  difficulty: "all",
  status: "all",
  dueOnly: false,
  lessonsOnly: false,
  query: "",
};

export function filtersActive(f: Filters): boolean {
  return (
    f.difficulty !== "all" || f.status !== "all" || f.dueOnly || f.lessonsOnly || f.query.trim() !== ""
  );
}

function Chip({
  active,
  onClick,
  children,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-11 rounded-md border px-3 py-1 text-xs md:min-h-0 md:px-2.5 font-medium transition-colors",
        active
          ? "border-accent/50 bg-accent-soft text-fg"
          : "border-border text-muted hover:border-border-strong hover:text-fg",
        active && tone,
      )}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      <span className="mr-1 hidden text-[11px] uppercase tracking-wider text-subtle lg:inline">{label}</span>
      {children}
    </div>
  );
}

interface Props {
  filters: Filters;
  onChange: (next: Filters) => void;
  dueCount: number;
  resultCount: number;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export function FilterBar({ filters, onChange, dueCount, resultCount, onExpandAll, onCollapseAll }: Props) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value });

  return (
    <div className="z-30 -mx-4 md:sticky md:top-14 border-y border-border bg-bg/90 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <div className="relative w-full sm:w-64">
          <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-subtle" width={14} height={14} />
          <input
            id="problem-search"
            value={filters.query}
            onChange={(e) => set("query", e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && (e.currentTarget.blur(), set("query", ""))}
            placeholder="Filter problems…"
            aria-label="Filter problems"
            className="h-11 w-full rounded-md md:h-8 border border-border bg-surface pl-8 pr-8 text-base text-fg outline-none md:text-sm placeholder:text-subtle focus:border-accent/60"
          />
          <Kbd className="absolute right-2 top-1/2 -translate-y-1/2">/</Kbd>
        </div>

        <Group label="Difficulty">
          {(["all", "Easy", "Medium", "Hard"] as const).map((d) => (
            <Chip key={d} active={filters.difficulty === d} onClick={() => set("difficulty", d)}>
              {d === "all" ? "All" : d}
            </Chip>
          ))}
        </Group>

        <Group label="Status">
          {(["all", "unseen", "struggled", "mastered"] as const).map((s) => (
            <Chip key={s} active={filters.status === s} onClick={() => set("status", s)}>
              {s === "all" ? "All" : s[0].toUpperCase() + s.slice(1)}
            </Chip>
          ))}
        </Group>

        <Group label="Show">
          <Chip active={filters.dueOnly} onClick={() => set("dueOnly", !filters.dueOnly)}>
            Due for review{dueCount > 0 ? ` (${dueCount})` : ""}
          </Chip>
          <Chip active={filters.lessonsOnly} onClick={() => set("lessonsOnly", !filters.lessonsOnly)}>
            Lessons only
          </Chip>
        </Group>

        <div className="ml-auto flex items-center gap-3 text-xs text-subtle">
          <span className="tabular-nums">{resultCount} shown</span>
          {filtersActive(filters) && (
            <button className="min-h-11 text-accent hover:underline md:min-h-0" onClick={() => onChange(DEFAULT_FILTERS)}>
              Clear
            </button>
          )}
          <button className="min-h-11 hover:text-fg md:min-h-0" onClick={onExpandAll}>Expand all</button>
          <button className="min-h-11 hover:text-fg md:min-h-0" onClick={onCollapseAll}>Collapse all</button>
        </div>
      </div>
    </div>
  );
}
