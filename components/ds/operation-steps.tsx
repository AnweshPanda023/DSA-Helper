"use client";

import { useState } from "react";
import type { OperationGuide } from "@/types/dsa";
import { CodeBlock } from "../ui/code-block";
import { cn } from "@/lib/utils";

export function OperationSteps({ operations }: { operations: OperationGuide[] }) {
  const [open, setOpen] = useState(operations[0]?.id ?? "");

  return (
    <div className="space-y-2">
      {operations.map((op) => {
        const on = open === op.id;
        return (
          <article key={op.id} className={cn("rounded-xl border bg-surface/60", on ? "border-accent/40" : "border-border")}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? "" : op.id)}
              className="flex min-h-12 w-full items-center justify-between gap-3 px-3.5 text-left text-sm font-semibold text-fg"
            >
              {op.title}
              <span className="text-subtle">{on ? "–" : "+"}</span>
            </button>
            {on && (
              <div className="space-y-3 border-t border-border p-3.5">
                <ol className="space-y-2">
                  {op.steps.map((text, i) => (
                    <li key={i} className="flex gap-2.5 text-sm leading-6 text-fg/90">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent-soft font-mono text-xs text-accent">{i + 1}</span>
                      {text}
                    </li>
                  ))}
                </ol>
                <CodeBlock code={op.code} title="python" />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
