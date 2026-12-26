"use client";

import { useState } from "react";
import type { DryRunStep } from "@/types/dsa";
import { CodeBlock } from "../ui/code-block";
import { TraceVisual } from "../visuals/trace-visual";

export function DryRun({ input, steps }: { input: string; steps: DryRunStep[] }) {
  const [i, setI] = useState(0);
  const step = steps[i];

  return (
    <section className="rounded-xl border border-border-strong bg-surface p-3.5 sm:p-5" aria-label="Step-by-step dry run">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-fg">Watch it run</h2>
        <p className="font-mono text-xs text-amber-300" aria-live="polite">
          Step {i + 1} of {steps.length}
        </p>
      </div>
      <p className="mt-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-muted">{input}</p>

      <div className="mt-3 space-y-3">
        {step.panels.map((panel, n) => (
          <div key={n} className="rounded-lg border border-border bg-bg p-2.5">
            <TraceVisual panel={panel} />
          </div>
        ))}
        <p className="text-sm leading-6 text-fg/90">{step.plain}</p>
        <CodeBlock code={step.python} title="this step" lineNumbers={false} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setI((n) => Math.max(0, n - 1))}
          disabled={i === 0}
          className="min-h-11 rounded-lg border border-border text-sm font-medium text-fg disabled:opacity-40"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => setI((n) => Math.min(steps.length - 1, n + 1))}
          disabled={i === steps.length - 1}
          className="min-h-11 rounded-lg bg-accent text-sm font-semibold text-white disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}
