import { RichText } from "../ui/rich-text";

/** Renders language-agnostic steps; leading spaces indent nested steps. */
export function PseudocodePanel({ steps }: { steps: string[] }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        Say the algorithm out loud in plain steps <em>before</em> you look at real code.
      </p>
      <ol className="overflow-hidden rounded-xl border border-border bg-surface font-mono text-[13.5px] leading-7">
        {steps.map((line, i) => {
          const indent = line.length - line.trimStart().length;
          return (
            <li key={i} className="flex gap-4 border-b border-border/50 px-4 last:border-b-0">
              <span className="w-5 shrink-0 select-none text-right text-xs leading-7 text-subtle/70">{i + 1}</span>
              <span className="whitespace-pre-wrap text-fg/90" style={{ paddingLeft: `${indent * 0.55}ch` }}>
                <RichText text={line.trimStart()} />
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
