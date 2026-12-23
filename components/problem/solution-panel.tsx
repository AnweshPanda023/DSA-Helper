"use client";

import { useState } from "react";
import type { ProblemContent } from "@/types/dsa";
import { cn } from "@/lib/utils";
import { CodeBlock } from "../ui/code-block";
import { ChevronIcon } from "../ui/icons";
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

export function SolutionPanel({ solution }: { solution: ProblemContent["solution"] }) {
  const [openAlt, setOpenAlt] = useState<number | null>(null);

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
