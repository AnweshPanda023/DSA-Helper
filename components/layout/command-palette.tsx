"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_BY_ID } from "@/data/categories";
import { DATA_STRUCTURES } from "@/data/data-structures";
import { PATTERNS } from "@/data/patterns";
import { cn } from "@/lib/utils";
import { useProblems } from "../problems-provider";
import { DifficultyBadge, Kbd } from "../ui/badges";
import { SearchIcon } from "../ui/icons";
import type { Difficulty } from "@/types/dsa";

interface Item {
  id: string;
  label: string;
  hint: string;
  href: string;
  keywords: string;
  difficulty?: Difficulty;
}

const PAGES: Item[] = [
  { id: "p-dash", label: "Dashboard", hint: "Page", href: "/", keywords: "home review daily" },
  { id: "p-patterns", label: "Patterns: If you see X, try Y", hint: "Page", href: "/patterns", keywords: "cheat sheet templates decision tree symptoms" },
  { id: "p-quiz", label: "Quiz", hint: "Page", href: "/quiz", keywords: "practice recall flashcards streak" },
  { id: "p-ds", label: "Data Structures Encyclopedia", hint: "Page", href: "/data-structures", keywords: "encyclopedia" },
  ...DATA_STRUCTURES.map((d) => ({
    id: `ds-${d.id}`,
    label: d.name,
    hint: "Data structure",
    href: `/data-structures#${d.id}`,
    keywords: `${d.tagline} ${d.signals.map((s) => s.keyword).join(" ")}`,
  })),
  ...PATTERNS.map((p) => ({
    id: `pattern-${p.id}`,
    label: p.name,
    hint: "Pattern",
    href: `/patterns#${p.id}`,
    keywords: `${p.tip} ${p.symptoms.map((s) => `${s.clue} ${s.keywords.join(" ")}`).join(" ")}`,
  })),
];

/** Mounted only while open, so its state (query, selection) resets for free. */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open ? <PaletteInner onClose={onClose} /> : null;
}

function PaletteInner({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { problems } = useProblems();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(
    () => [
      ...PAGES,
      ...problems.map((p) => ({
        id: p.slug,
        label: p.title,
        hint: `#${p.leetcodeId} · ${CATEGORY_BY_ID[p.category].name}`,
        href: `/problems/${p.slug}`,
        keywords: `${p.leetcodeId} ${CATEGORY_BY_ID[p.category].name} ${p.difficulty}`,
        difficulty: p.difficulty,
      })),
    ],
    [problems],
  );

  const results = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return items.slice(0, 12);
    return items
      .filter((it) => {
        const hay = `${it.label} ${it.keywords} ${it.hint}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 30);
  }, [items, query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function go(item: Item | undefined) {
    if (!item) return;
    onClose();
    const [path, hash] = item.href.split("#");
    if (hash && window.location.pathname === path) {
      // Same page: just change the fragment so the page's hash-driven selection updates.
      window.location.hash = hash;
    } else {
      router.push(item.href);
    }
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="animate-fade-in w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl shadow-black/60">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <SearchIcon className="text-subtle" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search problems, structures, pages…"
            className="h-12 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
            aria-label="Search"
          />
          <Kbd>Esc</Kbd>
        </div>

        <ul ref={listRef} className="max-h-[50vh] overflow-y-auto p-1.5" role="listbox">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches</li>}
          {results.map((item, i) => (
            <li
              key={item.id}
              role="option"
              aria-selected={i === active}
              data-index={i}
              onMouseMove={() => setActive(i)}
              onClick={() => go(item)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm",
                i === active ? "bg-hover text-fg" : "text-muted",
              )}
            >
              <span className="truncate">{item.label}</span>
              <span className="flex shrink-0 items-center gap-2 text-xs text-subtle">
                {item.difficulty && <DifficultyBadge difficulty={item.difficulty} />}
                {item.hint}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 border-t border-border px-4 py-2 text-[11px] text-subtle">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> navigate</span>
          <span className="flex items-center gap-1.5"><Kbd>↵</Kbd> open</span>
        </div>
      </div>
    </div>
  );
}
