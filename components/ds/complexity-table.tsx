import type { ComplexityRow } from "@/types/dsa";
import { ComplexityBadge, ComplexityLegend } from "../ui/complexity-badge";
import { RichText } from "../ui/rich-text";

export function ComplexityTable({ rows, note }: { rows: ComplexityRow[]; note?: string }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-subtle">
              <th className="px-3 py-3 font-medium sm:px-4">Op</th>
              <th className="px-2 py-3 font-medium sm:px-4">Average</th>
              <th className="px-2 py-3 font-medium sm:px-4">Worst</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.operation} className="border-b border-border/60 last:border-b-0">
                <td className="px-3 py-3 font-medium sm:px-4">
                  {r.operation}
                  {r.note && <span className="mt-1 block text-[11px] font-normal leading-4 text-muted sm:hidden"><RichText text={r.note} /></span>}
                </td>
                <td className="px-2 py-3 align-top sm:px-4">
                  <ComplexityBadge value={r.average} />
                </td>
                <td className="px-2 py-3 align-top sm:px-4">
                  <ComplexityBadge value={r.worst} />
                </td>
                <td className="hidden px-4 py-3 text-xs leading-5 text-muted sm:table-cell">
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
