"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDueQueue } from "@/lib/progress/hooks";
import { cn } from "@/lib/utils";
import { Kbd } from "../ui/badges";
import { SearchIcon } from "../ui/icons";
import { NAV_TABS } from "./bottom-nav";


export function Navbar({ onOpenPalette, onOpenHelp }: { onOpenPalette: () => void; onOpenHelp: () => void }) {
  const pathname = usePathname();
  const { queue, hydrated } = useDueQueue();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-accent to-[#5b8def] text-[11px] font-bold text-white">
            {"{}"}
          </span>
          <span>
            Pattern<span className="text-muted">Forge</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm md:flex" aria-label="Primary">
          {NAV_TABS.map((l) => {
            const active = l.match(pathname);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-2.5 py-1.5 transition-colors",
                  active ? "bg-hover text-fg" : "text-muted hover:bg-hover/60 hover:text-fg",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {hydrated && queue.length > 0 && (
            <Link
              href="/#daily-review"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-md border border-accent/30 bg-accent-soft px-2.5 text-xs font-medium text-[#c9c0ff] transition hover:border-accent/60 md:min-h-8"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {queue.length} due
            </Link>
          )}
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-border bg-surface px-2.5 text-sm text-muted transition hover:border-border-strong hover:text-fg md:min-h-8"
            aria-label="Open command palette"
          >
            <SearchIcon width={14} height={14} />
            <span className="hidden sm:inline">Search</span>
            <Kbd className="hidden md:inline-flex">Ctrl K</Kbd>
          </button>
          <button
            type="button"
            onClick={onOpenHelp}
            className="hidden h-8 w-8 place-items-center md:grid rounded-md border border-border bg-surface text-sm text-muted transition hover:border-border-strong hover:text-fg"
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
          >
            ?
          </button>
        </div>
      </div>
    </header>
  );
}
