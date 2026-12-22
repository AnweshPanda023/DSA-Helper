import type { ComplexityRow } from "@/data/types";
import { RichText } from "../ui/rich-text";

function tone(v: string): string {
  if (v.startsWith("O(1)")) return "text-easy";
  if (v.includes("log") || v.includes("α")) return "text-[#7cc4ff]";
  if (v === "O(n)" || v.startsWith("O(V") || v.startsWith("O(L)")) return "text-medium";
  if (v === "—") return "text-subtle";
  return "text-hard";
}

export function ComplexityTable({ rows, note }: { rows: ComplexityRow[]; note?: string }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[520px] border-collapse text-sm">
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
                <td className={`px-4 py-3 font-mono ${tone(r.average)}`}>{r.average}</td>
                <td className={`px-4 py-3 font-mono ${tone(r.worst)}`}>{r.worst}</td>
                <td className="px-4 py-3 text-xs leading-5 text-muted">{r.note ? <RichText text={r.note} /> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <p className="mt-2.5 text-xs leading-5 text-muted">
          <RichText text={note} />
        </p>
      )}
    </div>
  );
}
