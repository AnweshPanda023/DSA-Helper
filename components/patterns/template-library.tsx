"use client";

import { useState } from "react";
import { PATTERNS } from "@/data/patterns";
import { renderTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";
import type { Pattern, TemplateVariant } from "@/types/dsa";
import { CodeBlock } from "../ui/code-block";
import { CheckIcon, ChevronIcon, CopyIcon, EyeOffIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

interface Props {
  /** Pattern selected elsewhere (URL hash): open by default until the user toggles it. */
  focusId: string;
}

export function TemplateLibrary({ focusId }: Props) {
  // Explicit user choices override the default ("open if it is the focused pattern").
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const isOpen = (id: string) => overrides[id] ?? id === focusId;
  const allOpen = PATTERNS.every((p) => isOpen(p.id));

  function toggle(id: string) {
    setOverrides((prev) => ({ ...prev, [id]: !isOpen(id) }));
  }
  function setAll(open: boolean) {
    setOverrides(Object.fromEntries(PATTERNS.map((p) => [p.id, open])));
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Each skeleton keeps the scaffolding fixed and highlights the <span className="font-medium text-medium">FILL THIS IN</span>{" "}
          lines — the 2–3 lines that change from problem to problem. Use <em>Hide Comments</em> to retype the logic from memory.
        </p>
        <button
          type="button"
          onClick={() => setAll(!allOpen)}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted transition hover:border-border-strong hover:text-fg"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ul className="space-y-3">
        {PATTERNS.map((pattern, i) => (
          <li key={pattern.id} id={`tpl-${pattern.id}`} className="scroll-mt-20">
            <PatternCard
              pattern={pattern}
              index={i + 1}
              open={isOpen(pattern.id)}
              focused={pattern.id === focusId}
              onToggle={() => toggle(pattern.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PatternCard({
  pattern,
  index,
  open,
  focused,
  onToggle,
}: {
  pattern: Pattern;
  index: number;
  open: boolean;
  focused: boolean;
  onToggle: () => void;
}) {
  const panelId = `panel-${pattern.id}`;
  return (
    <section className={cn("rounded-xl border bg-surface/60 transition", focused ? "border-accent/40" : "border-border")}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 px-5 py-4 text-left"
      >
        <span className="font-mono text-xs text-subtle">{String(index).padStart(2, "0")}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold tracking-tight text-fg">{pattern.name}</span>
          <span className="mt-0.5 block text-sm text-muted">{pattern.tagline}</span>
        </span>
        <span className="hidden shrink-0 rounded-md border border-border px-2 py-1 text-[11px] text-subtle sm:block">
          {pattern.templates.length} {pattern.templates.length === 1 ? "template" : "templates"}
        </span>
        <ChevronIcon className={cn("shrink-0 text-subtle transition-transform", open ? "rotate-90" : "rotate-0")} />
      </button>

      {open && (
        <div id={panelId} className="animate-fade-in space-y-6 border-t border-border px-5 py-5">
          {pattern.templates.map((variant) => (
            <TemplateCard key={variant.id} variant={variant} />
          ))}
        </div>
      )}
    </section>
  );
}

function TemplateCard({ variant }: { variant: TemplateVariant }) {
  const [hideComments, setHideComments] = useState(false);
  const [copied, setCopied] = useState(false);
  const rendered = renderTemplate(variant.skeleton, hideComments);

  async function copy() {
    try {
      await navigator.clipboard.writeText(rendered.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 max-w-2xl">
          <h3 className="text-sm font-semibold text-fg">{variant.title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">
            <RichText text={variant.description} />
          </p>
          <p className="mt-1.5 flex gap-4 font-mono text-xs text-subtle">
            <span>time: {variant.time}</span>
            <span>space: {variant.space}</span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setHideComments((v) => !v)}
            aria-pressed={hideComments}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition",
              hideComments
                ? "border-accent/50 bg-accent-soft text-fg"
                : "border-border text-muted hover:border-border-strong hover:text-fg",
            )}
          >
            <EyeOffIcon width={13} height={13} />
            {hideComments ? "Show Comments" : "Hide Comments (Self-Test)"}
          </button>
          <button
            type="button"
            onClick={copy}
            className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white transition hover:brightness-110"
          >
            {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
            {copied ? "Copied!" : "Copy Template"}
          </button>
        </div>
      </div>

      <CodeBlock
        code={rendered.code}
        title="python"
        hideCopy
        lineNumbers
        highlightLines={rendered.fillLines}
        emphasize="FILL THIS IN"
      />
      <p className="mt-2 text-xs text-subtle">
        {rendered.fillLines.length} highlighted {rendered.fillLines.length === 1 ? "line changes" : "lines change"} per problem
        {hideComments && " · comments hidden: recall what each highlighted line must do"}
      </p>
    </div>
  );
}
