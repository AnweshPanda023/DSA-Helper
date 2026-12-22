"use client";

import { useState } from "react";
import type { Hint } from "@/data/types";
import { cn } from "@/lib/utils";
import { Kbd } from "../ui/badges";
import { ChevronIcon, LockIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

const LEVEL_STYLE: Record<Hint["level"], string> = {
  Nudge: "text-easy bg-easy/10 border-easy/20",
  Approach: "text-medium bg-medium/10 border-medium/20",
  "Edge Case": "text-hard bg-hard/10 border-hard/20",
};

interface Props {
  hints: Hint[];
  revealed: number;
  onReveal: () => void;
}

export function HintsPanel({ hints, revealed, onReveal }: Props) {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        Struggle productively. Open one hint at a time — press <Kbd>h</Kbd> to reveal the next.
      </p>

      {hints.map((hint, i) => {
        const isRevealed = i < revealed;
        const isNext = i === revealed;
        const isOpen = isRevealed && !collapsed[i];

        return (
          <div
            key={i}
            className={cn(
              "overflow-hidden rounded-xl border transition-colors",
              isRevealed ? "border-border-strong bg-surface" : "border-border bg-surface/40",
            )}
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border-strong text-xs font-medium text-muted">
                {i + 1}
              </span>
              <span
                className={cn(
                  "rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none",
                  LEVEL_STYLE[hint.level],
                )}
              >
                {hint.level}
              </span>
              <span className="flex-1" />

              {isRevealed && (
                <button
                  type="button"
                  onClick={() => setCollapsed((c) => ({ ...c, [i]: !c[i] }))}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? "Collapse hint" : "Expand hint"}
                  className="rounded-md p-1 text-subtle hover:bg-hover hover:text-fg"
                >
                  <ChevronIcon className={cn("transition-transform", isOpen && "rotate-90")} />
                </button>
              )}
              {isNext && (
                <button
                  type="button"
                  onClick={onReveal}
                  className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:brightness-110"
                >
                  Reveal hint
                </button>
              )}
              {!isRevealed && !isNext && <LockIcon className="text-subtle/60" width={14} height={14} />}
            </div>

            {isOpen && (
              <div className="animate-fade-in border-t border-border px-4 py-3.5 text-[15px] leading-7 text-fg/90">
                <RichText text={hint.text} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
