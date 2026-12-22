import type { Pitfall } from "@/data/types";
import { CodeBlock } from "../ui/code-block";
import { RichText } from "../ui/rich-text";

export function PitfallsPanel({ pitfalls }: { pitfalls: Pitfall[] }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Classic bugs for this exact problem — scan them before you submit.</p>
      {pitfalls.map((p, i) => (
        <article key={p.title} className="rounded-xl border border-border bg-surface p-5">
          <div className="mb-2 flex items-start gap-3">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-hard/15 text-[11px] font-semibold text-hard">
              {i + 1}
            </span>
            <h3 className="text-[15px] font-semibold leading-6 tracking-tight">{p.title}</h3>
          </div>
          <p className="pl-8 text-[15px] leading-7 text-fg/80">
            <RichText text={p.description} />
          </p>
          {(p.buggy || p.fixed) && (
            <div className="mt-4 grid gap-3 pl-8 lg:grid-cols-2">
              {p.buggy && <CodeBlock code={p.buggy} title="Buggy" tone="bad" lineNumbers={false} />}
              {p.fixed && <CodeBlock code={p.fixed} title="Fixed" tone="good" lineNumbers={false} />}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
