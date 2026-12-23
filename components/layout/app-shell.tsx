"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { ProblemMeta } from "@/types/dsa";
import { isTypingTarget } from "@/lib/utils";
import { ProblemsProvider } from "../problems-provider";
import { BottomNav } from "./bottom-nav";
import { CommandPalette } from "./command-palette";
import { Navbar } from "./navbar";
import { ShortcutsHelp } from "./shortcuts-help";

const GO_TARGETS: Record<string, string> = { d: "/", p: "/patterns", s: "/data-structures", q: "/quiz" };

export function AppShell({ problems, children }: { problems: ProblemMeta[]; children: ReactNode }) {
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const pendingG = useRef<number | null>(null);

  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const closeHelp = useCallback(() => setHelpOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Cmd/Ctrl+K works everywhere, even inside inputs
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;

      // "g" then d/p/s — vim-style go-to
      if (pendingG.current !== null) {
        window.clearTimeout(pendingG.current);
        pendingG.current = null;
        const target = GO_TARGETS[e.key.toLowerCase()];
        if (target) {
          e.preventDefault();
          router.push(target);
          return;
        }
      }
      if (e.key === "g") {
        pendingG.current = window.setTimeout(() => (pendingG.current = null), 900);
        return;
      }

      if (e.key === "/") {
        e.preventDefault();
        const search = document.getElementById("problem-search") as HTMLInputElement | null;
        if (search) search.focus();
        else setPaletteOpen(true);
      } else if (e.key === "?") {
        e.preventDefault();
        setHelpOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <ProblemsProvider problems={problems}>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} onOpenHelp={() => setHelpOpen(true)} />
      <main className="flex-1 pb-(--bottom-nav)">{children}</main>
      <BottomNav />
      <footer className="hidden border-t border-border py-6 text-center text-xs text-subtle md:block">
        PatternForge · progress is stored locally in your browser ·{" "}
        <button onClick={() => setHelpOpen(true)} className="underline-offset-2 hover:text-muted hover:underline">
          keyboard shortcuts
        </button>
      </footer>
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <ShortcutsHelp open={helpOpen} onClose={closeHelp} />
    </ProblemsProvider>
  );
}
