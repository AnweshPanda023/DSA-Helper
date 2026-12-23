"use client";

import { useEffect } from "react";
import { Kbd } from "../ui/badges";

const GROUPS: { title: string; items: { keys: string[]; label: string }[] }[] = [
  {
    title: "Global",
    items: [
      { keys: ["Ctrl", "K"], label: "Command palette (search anything)" },
      { keys: ["/"], label: "Focus search" },
      { keys: ["g", "d"], label: "Go to Dashboard" },
      { keys: ["g", "p"], label: "Go to Patterns" },
      { keys: ["g", "s"], label: "Go to Data Structures" },
      { keys: ["g", "q"], label: "Go to Quiz" },
      { keys: ["?"], label: "Show this help" },
    ],
  },
  {
    title: "Dashboard",
    items: [
      { keys: ["j"], label: "Next problem" },
      { keys: ["k"], label: "Previous problem" },
      { keys: ["↵"], label: "Open focused problem" },
    ],
  },
  {
    title: "Problem page",
    items: [
      { keys: ["1", "–", "4"], label: "Open or close a thinking step" },
      { keys: ["h"], label: "Reveal next hint" },
      { keys: ["?"], label: "Show this help" },
      { keys: ["r"], label: "Toggle Active Recall mode" },
      { keys: ["Shift", "1–4"], label: "Rate: Forgot / Hard / Good / Easy" },
      { keys: ["["], label: "Previous problem in roadmap" },
      { keys: ["]"], label: "Next problem in roadmap" },
    ],
  },
  {
    title: "Patterns page",
    items: [
      { keys: ["/"], label: "Filter the “If you see …” clues" },
      { keys: ["↵"], label: "Open the first matching pattern" },
      { keys: ["Esc"], label: "Clear the filter" },
    ],
  },
  {
    title: "Data Structures page",
    items: [
      { keys: ["j"], label: "Next data structure" },
      { keys: ["k"], label: "Previous data structure" },
      { keys: ["1"], label: "From-scratch code tab" },
      { keys: ["2"], label: "Interview stdlib tab" },
    ],
  },
];

export function ShortcutsHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      <div className="animate-fade-in max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border-strong bg-surface p-6 shadow-2xl shadow-black/60">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold">Keyboard shortcuts</h2>
          <button onClick={onClose} className="text-sm text-muted hover:text-fg" aria-label="Close">
            Esc
          </button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {GROUPS.map((g) => (
            <section key={g.title}>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">{g.title}</h3>
              <ul className="space-y-2">
                {g.items.map((it) => (
                  <li key={it.label} className="flex items-center justify-between gap-3 text-sm text-muted">
                    <span>{it.label}</span>
                    <span className="flex shrink-0 gap-1">
                      {it.keys.map((k, i) => (
                        <Kbd key={i}>{k}</Kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
