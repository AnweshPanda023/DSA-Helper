import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronIcon } from "../ui/icons";

interface Props {
  step: number;
  title: string;
  summary: string;
  open: boolean;
  onToggle: () => void;
  /** Opens the following step; omitted on the last one. */
  onNext?: () => void;
  children: ReactNode;
}

/** One collapsible stage of the 4-step thinking pipeline. */
export function ThinkingStep({ step, title, summary, open, onToggle, onNext, children }: Props) {
  return (
    <section
      id={`step-${step}`}
      className={cn("scroll-mt-20 overflow-hidden rounded-xl border bg-surface/60", open ? "border-border-strong" : "border-border")}
    >
      <h2>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`step-panel-${step}`}
          className="flex min-h-16 w-full items-center gap-3 px-3.5 py-3 text-left sm:px-5"
        >
          <span
            className={cn(
              "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm font-semibold",
              open ? "border-accent bg-accent text-white" : "border-border-strong text-muted",
            )}
          >
            {step}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold leading-5 text-fg">{title}</span>
            <span className="mt-0.5 block text-xs leading-4 text-muted">{summary}</span>
          </span>
          <ChevronIcon className={cn("shrink-0 text-subtle transition-transform", open && "rotate-90")} />
        </button>
      </h2>
      {open && (
        <div id={`step-panel-${step}`} className="animate-fade-in space-y-4 border-t border-border p-3.5 sm:p-5">
          {children}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="min-h-11 w-full rounded-lg border border-accent/40 bg-accent-soft text-sm font-medium text-fg transition hover:border-accent"
            >
              Next: step {step + 1}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
