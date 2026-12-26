"use client";

import Link from "next/link";
import { useState } from "react";
import { DATA_STRUCTURE_BY_ID } from "@/data/data-structures";
import { FILL_MARKER } from "@/data/patterns";
import { renderTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";
import type { Pattern, TemplateVariant } from "@/types/dsa";
import { CodeBlock } from "../ui/code-block";
import { BoltIcon, CheckIcon, ChevronIcon, CopyIcon, EyeOffIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";
import { ProblemChips } from "./problem-chips";
import { VisualDiagram } from "../visuals/diagrams";

export function PatternCard({ pattern, open, onToggle }: { pattern: Pattern; open: boolean; onToggle: () => void }) {
  const panelId = `panel-${pattern.id}`;
  return (
    <article id={pattern.id} className={cn("scroll-mt-32 rounded-xl border bg-surface/60", open ? "border-accent/40" : "border-border")}>
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panelId} className="flex min-h-16 w-full items-center gap-3 px-3.5 py-3 text-left sm:px-5">
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-fg">{pattern.name}</span>
            <span className="mt-1 flex items-start gap-1.5 text-[13px] leading-5 text-[#c9c0ff]">
              <BoltIcon width={12} height={12} className="mt-1 shrink-0 text-accent" />
              {pattern.tip}
            </span>
          </span>
          <ChevronIcon className={cn("shrink-0 text-subtle transition-transform", open && "rotate-90")} />
        </button>
      </h3>

      {open && (
        <div id={panelId} className="animate-fade-in space-y-4 border-t border-border p-3.5 sm:p-5">
          <VisualDiagram id={pattern.visualId} />
          <p className="text-sm leading-6 text-fg/90">
            <RichText text={pattern.description} />
          </p>

          <Block title="When to use">
            <List items={pattern.whenToUse} />
          </Block>
          <Block title="Tricks">
            <List items={pattern.tricks} />
          </Block>
          <div className="rounded-lg border border-medium/20 bg-medium/5 p-3 text-sm leading-6 text-muted">
            <span className="font-medium text-medium">Watch out: </span>
            <RichText text={pattern.watchOut} />
          </div>

          {pattern.templates.map((v) => (
            <Template key={v.id} variant={v} />
          ))}

          <Block title="Practice">
            <ProblemChips slugs={pattern.problems} />
          </Block>
          <div className="flex flex-wrap gap-2">
            {pattern.dataStructures.map((id) => (
              <Link key={id} href={`/data-structures#${id}`} className="flex min-h-11 items-center rounded-lg border border-border px-3 text-xs text-muted hover:text-fg md:min-h-8">
                {DATA_STRUCTURE_BY_ID[id].name} →
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-subtle">{title}</h4>
      {children}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-muted">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span className="min-w-0 break-words">
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Template({ variant }: { variant: TemplateVariant }) {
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
    <div className="space-y-2">
      <div>
        <h4 className="text-sm font-semibold text-fg">{variant.title}</h4>
        <p className="text-[13px] leading-5 text-muted">
          <RichText text={variant.description} />
        </p>
        <p className="mt-1 font-mono text-[11px] text-subtle">
          time {variant.time} · space {variant.space}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex">
        <button
          type="button"
          onClick={() => setHideComments((v) => !v)}
          aria-pressed={hideComments}
          className={cn(
            "flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium md:min-h-8",
            hideComments ? "border-accent/50 bg-accent-soft text-fg" : "border-border text-muted hover:text-fg",
          )}
        >
          <EyeOffIcon width={13} height={13} />
          {hideComments ? "Show comments" : "Hide comments"}
        </button>
        <button type="button" onClick={copy} className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-medium text-white hover:brightness-110 md:min-h-8">
          {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
          {copied ? "Copied!" : "Copy template"}
        </button>
      </div>
      <CodeBlock code={rendered.code} title="python" hideCopy lineNumbers={false} highlightLines={rendered.fillLines} emphasize={FILL_MARKER} />
    </div>
  );
}
