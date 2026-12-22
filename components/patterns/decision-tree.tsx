"use client";

import { useCallback, useEffect, useState } from "react";
import { DECISION_BY_ID, DECISION_ROOT } from "@/data/patterns/decision-tree";
import { TEMPLATE_BY_ID } from "@/data/patterns/templates";
import type { DecisionResult } from "@/data/types";
import { isTypingTarget } from "@/lib/utils";
import { Kbd } from "../ui/badges";
import { ArrowLeftIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ProblemChips } from "./problem-chips";

interface Step {
  choice: string;
  /** Next node id, or the terminal result. */
  next: string | DecisionResult;
}

export function DecisionTree() {
  // The whole UI state is the path of choices taken; everything else is derived from it.
  const [path, setPath] = useState<Step[]>([]);

  const last = path[path.length - 1];
  const result = last && typeof last.next !== "string" ? last.next : null;
  const nodeId = last && typeof last.next === "string" ? last.next : DECISION_ROOT;
  const node = DECISION_BY_ID.get(nodeId)!;

  const choose = useCallback(
    (index: number) => {
      const option = node.options[index];
      if (!option) return;
      setPath((p) => [
        ...p,
        { choice: option.label, next: typeof option.next === "string" ? option.next : option.next.result },
      ]);
    },
    [node],
  );

  const back = useCallback(() => setPath((p) => p.slice(0, -1)), []);
  const reset = () => setPath([]);

  // 1–9 choose, Backspace goes back
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || isTypingTarget(e.target)) return;
      if (e.key === "Backspace") {
        e.preventDefault();
        back();
        return;
      }
      const n = Number(e.key);
      if (!result && n >= 1 && n <= node.options.length) choose(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, back, node, result]);

  const template = result?.templateId ? TEMPLATE_BY_ID[result.templateId] : undefined;

  return (
    <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      {path.length > 0 && (
        <ol className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-muted" aria-label="Your path">
          {path.map((s, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span className="rounded-md border border-border bg-bg/60 px-2 py-1">{s.choice}</span>
              {i < path.length - 1 && <span className="text-subtle">→</span>}
            </li>
          ))}
        </ol>
      )}

      {!result ? (
        <div key={node.id} className="animate-fade-in">
          <h3 className="text-lg font-semibold tracking-tight">{node.question}</h3>
          {node.hint && <p className="mt-1 text-sm text-muted">{node.hint}</p>}
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {node.options.map((o, i) => (
              <button
                key={o.label}
                onClick={() => choose(i)}
                className="flex items-center gap-3 rounded-lg border border-border bg-bg/50 px-4 py-3 text-left text-sm transition hover:border-accent/50 hover:bg-hover"
              >
                <Kbd>{i + 1}</Kbd>
                <span className="leading-5">{o.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-fade-in space-y-4">
          <div className="rounded-xl border border-accent/40 bg-gradient-to-br from-accent-soft to-transparent p-5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-accent">Try this</div>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{result.technique}</h3>
            <p className="mt-2 text-[15px] leading-7 text-fg/85">
              <RichText text={result.detail} />
            </p>
            {template && (
              <a href={`#tpl-${template.id}`} className="mt-3 inline-block text-sm text-accent hover:underline">
                See the {template.name} code template ↓
              </a>
            )}
          </div>
          <div>
            <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-subtle">Practice with</div>
            <ProblemChips slugs={result.examples} />
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-xs text-muted">
        <button
          onClick={back}
          disabled={path.length === 0}
          className="flex items-center gap-1.5 enabled:hover:text-fg disabled:opacity-40"
        >
          <ArrowLeftIcon width={13} height={13} /> Back <Kbd>⌫</Kbd>
        </button>
        <button onClick={reset} disabled={path.length === 0} className="enabled:hover:text-fg disabled:opacity-40">
          Start over
        </button>
      </div>
    </div>
  );
}
