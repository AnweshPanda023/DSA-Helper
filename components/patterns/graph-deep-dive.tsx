import { GRAPH_DEEP_DIVE } from "@/data/patterns";
import { CodeBlock } from "../ui/code-block";

const PRE = "overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-[12px] leading-5 text-[#b6bcc8]";

export function GraphDeepDive() {
  return (
    <details className="group rounded-xl border border-accent/30 bg-accent-soft/40">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-3.5 sm:px-5">
        <span>
          <span className="block text-[15px] font-semibold text-fg">Deep dive: grids & graph storage</span>
          <span className="block text-xs text-muted">Directions, bounds, visited, matrix vs list</span>
        </span>
        <span className="text-subtle transition-transform group-open:rotate-90">›</span>
      </summary>
      <div className="space-y-4 border-t border-border p-3.5 sm:p-5">
        <pre className={PRE}>{GRAPH_DEEP_DIVE.gridPicture}</pre>
        <CodeBlock code={GRAPH_DEEP_DIVE.directions} title="directions and bounds" />
        <pre className={PRE} tabIndex={0}>{GRAPH_DEEP_DIVE.matrixPicture}</pre>
        {GRAPH_DEEP_DIVE.comparisons.map((table) => (
          <div key={table.title}>
            <h4 className="mb-1.5 text-sm font-semibold text-fg">{table.title}</h4>
            <div className="overflow-x-auto rounded-lg border border-border bg-surface">
              <table className="w-full text-left text-xs">
                <thead className="text-subtle">
                  <tr className="border-b border-border">
                    <th className="px-2.5 py-2 font-medium" />
                    {table.columns.map((c) => (
                      <th key={c} className="px-2.5 py-2 font-medium">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map(([label, a, b]) => (
                    <tr key={label} className="border-b border-border/60 last:border-b-0">
                      <th scope="row" className="px-2.5 py-2 font-medium text-muted">{label}</th>
                      <td className="px-2.5 py-2 text-fg/90">{a}</td>
                      <td className="px-2.5 py-2 text-fg/90">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}
