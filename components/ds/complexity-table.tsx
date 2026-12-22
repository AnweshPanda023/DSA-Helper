import type { ComplexityRow } from "@/types/dsa";
import { ComplexityBadge, ComplexityLegend } from "../ui/complexity-badge";
import { RichText } from "../ui/rich-text";

export function ComplexityTable({ rows, note }: { rows: ComplexityRow[]; note?: string }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-subtle">
              <th className="px-4 py-3 font-medium">Operation</th>
              <th className="px-4 py-3 font-medium">Average</th>
              <th className="px-4 py-3 font-medium">Worst</th>
              <th className="px-4 py-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.operation} className="border-b border-border/60 last:border-b-0">
                <td className="px-4 py-3 font-medium">{r.operation}</td>
                <td className="px-4 py-3">
                  <ComplexityBadge value={r.average} />
                </td>
                <td className="px-4 py-3">
                  <ComplexityBadge value={r.worst} />
                </td>
                <td className="px-4 py-3 text-xs leading-5 text-muted">
                  {r.note ? <RichText text={r.note} /> : <span className="text-subtle">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {note ? (
          <p className="max-w-2xl text-xs leading-5 text-muted">
            <RichText text={note} />
          </p>
        ) : (
          <span />
        )}
        <ComplexityLegend />
      </div>
    </div>
  );
}
