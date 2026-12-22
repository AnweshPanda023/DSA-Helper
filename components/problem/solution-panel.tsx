"use client";

import { useState } from "react";
import type { ProblemContent } from "@/data/types";
import { cn } from "@/lib/utils";
import { CodeBlock } from "../ui/code-block";
import { ChevronIcon, EyeOffIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

function ComplexityCard({ label, value, explanation }: { label: string; value: string; explanation: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-xs font-medium uppercase tracking-wider text-subtle">{label}</div>
      <div className="mt-1 font-mono text-xl font-semibold text-fg">{value}</div>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        <RichText text={explanation} />
      </p>
    </div>
  );
}

interface Props {
  solution: ProblemContent["solution"];
  revealed: boolean;
  onReveal: () => void;
}

export function SolutionPanel({ solution, revealed, onReveal }: Props) {
  const [openAlt, setOpenAlt] = useState<number | null>(null);

  if (!revealed) {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-border-strong bg-surface/40 px-6 py-16 text-center">
        <EyeOffIcon width={28} height={28} className="mb-3 text-subtle" />
        <h3 className="text-base font-semibold">Solution hidden</h3>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Have you written the pseudocode yourself? Retrieval beats re-reading. Try first, then peek.
        </p>
        <button
          type="button"
          onClick={onReveal}
          className="mt-5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
        >
          I&apos;ve tried — show the solution
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <CodeBlock code={solution.code} title="solution.py" />

      <div className="grid gap-3 sm:grid-cols-2">
        <ComplexityCard label="Time" value={solution.time.value} explanation={solution.time.explanation} />
        <ComplexityCard label="Space" value={solution.space.value} explanation={solution.space.explanation} />
      </div>

      {solution.alternatives && solution.alternatives.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-medium uppercase tracking-wider text-subtle">Alternative approaches</h3>
          {solution.alternatives.map((alt, i) => {
            const open = openAlt === i;
            return (
              <div key={alt.title} className="overflow-hidden rounded-xl border border-border bg-surface/60">
                <button
                  type="button"
                  onClick={() => setOpenAlt(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium hover:bg-hover/50"
                >
                  <ChevronIcon className={cn("text-subtle transition-transform", open && "rotate-90")} />
                  {alt.title}
                </button>
                {open && (
                  <div className="animate-fade-in space-y-3 border-t border-border p-4">
                    <p className="text-sm leading-6 text-muted">
                      <RichText text={alt.note} />
                    </p>
                    <CodeBlock code={alt.code} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
