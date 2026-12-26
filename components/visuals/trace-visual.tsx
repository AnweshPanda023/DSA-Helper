import type { TraceCell, TracePanel, TraceTone } from "@/types/dsa";
import { cn } from "@/lib/utils";

const TONE: Record<TraceTone, string> = {
  idle: "border-slate-500/70 bg-slate-800 text-slate-50",
  active: "border-amber-400 bg-amber-900/70 text-amber-50",
  visited: "border-emerald-400 bg-emerald-900/70 text-emerald-50",
  window: "border-emerald-400/80 bg-emerald-950 text-emerald-50",
  done: "border-sky-400 bg-sky-950 text-sky-50",
  bad: "border-rose-400 bg-rose-950 text-rose-50",
  muted: "border-slate-700 bg-slate-900 text-slate-500",
};

function Cell({ cell }: { cell: TraceCell }) {
  return (
    <div className="flex min-w-10 flex-col items-center gap-0.5">
      {cell.label && <span className="font-mono text-[10px] text-slate-400">{cell.label}</span>}
      <span className={cn("grid h-10 min-w-10 place-items-center rounded-md border px-1.5 font-mono text-sm", TONE[cell.tone ?? "idle"])}>
        {cell.value}
      </span>
      <span className="h-4 font-mono text-[10px] font-semibold text-amber-300">{cell.pointers?.join(" ") ?? ""}</span>
    </div>
  );
}

function Caption({ text }: { text?: string }) {
  if (!text) return null;
  return <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-subtle">{text}</p>;
}

function TreeView({ nodes }: { nodes: Extract<TracePanel, { kind: "tree" }>["nodes"] }) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const kids = new Map<string, typeof nodes>();
  for (const n of nodes) {
    if (!n.parent) continue;
    const list = kids.get(n.parent) ?? [];
    list.push(n);
    kids.set(n.parent, list);
  }
  const root = nodes.find((n) => !n.parent);
  if (!root) return null;

  function Branch({ id, depth }: { id: string; depth: number }) {
    const node = byId.get(id);
    if (!node) return null;
    const children = (kids.get(id) ?? []).slice().sort((a, b) => (a.side === "left" ? -1 : 1) - (b.side === "left" ? -1 : 1));
    return (
      <div className="flex flex-col items-center">
        <span className={cn("grid h-9 min-w-9 place-items-center rounded-full border px-2 font-mono text-sm", TONE[node.tone ?? "idle"])}>{node.label}</span>
        {children.length > 0 && (
          <div className="mt-2 flex items-start gap-3">
            {children.map((c) => (
              <Branch key={c.id} id={c.id} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto py-1">
      <Branch id={root.id} depth={0} />
    </div>
  );
}

export function TraceVisual({ panel }: { panel: TracePanel }) {
  if (panel.kind === "cells") {
    return (
      <div>
        <Caption text={panel.caption} />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {panel.cells.map((cell, i) => (
            <Cell key={i} cell={cell} />
          ))}
        </div>
      </div>
    );
  }

  if (panel.kind === "bars") {
    const max = Math.max(...panel.bars.map((b) => b.value), 1);
    return (
      <div>
        <Caption text={panel.caption} />
        <div className="flex h-28 items-end gap-1.5 overflow-x-auto">
          {panel.bars.map((bar, i) => (
            <div key={i} className="flex min-w-8 flex-1 flex-col items-center justify-end gap-1">
              <span className="font-mono text-[10px] text-amber-300">{bar.pointers?.join(" ") ?? ""}</span>
              <span className={cn("w-full rounded-t-md border", TONE[bar.tone ?? "idle"])} style={{ height: `${Math.max(16, (bar.value / max) * 72)}px` }} />
              <span className="font-mono text-[10px] text-slate-300">{bar.label ?? bar.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (panel.kind === "grid") {
    return (
      <div>
        <Caption text={panel.caption} />
        <div className="inline-flex flex-col gap-1">
          {panel.rows.map((row, r) => (
            <div key={r} className="flex gap-1">
              {row.map((cell, c) => (
                <Cell key={c} cell={{ ...cell, label: cell.label ?? `${r},${c}` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (panel.kind === "map") {
    return (
      <div>
        <Caption text={panel.caption} />
        {panel.entries.length === 0 ? (
          <p className="font-mono text-xs text-slate-500">empty</p>
        ) : (
          <ul className="flex flex-wrap gap-1.5">
            {panel.entries.map((e) => (
              <li key={e.key} className={cn("rounded-md border px-2 py-1 font-mono text-xs", TONE[e.tone ?? "idle"])}>
                {e.key} → {e.value}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (panel.kind === "stack" || panel.kind === "queue" || panel.kind === "list") {
    const items = panel.kind === "stack" ? [...panel.items].reverse() : panel.items;
    const topIndex = 0;
    return (
      <div>
        <Caption text={panel.caption} />
        <div className={cn("flex gap-1.5", panel.kind === "stack" ? "flex-col items-start" : "overflow-x-auto")}>
          {items.length === 0 && <span className="font-mono text-xs text-slate-500">empty</span>}
          {items.map((item, i) => (
            <span key={i} className={cn("rounded-md border px-2.5 py-1.5 font-mono text-xs", TONE[item.tone ?? "idle"])}>
              {item.value}
              {panel.kind === "stack" && i === topIndex ? "  ← top" : ""}
              {panel.kind === "queue" && i === 0 ? "  ← front" : ""}
            </span>
          ))}
        </div>
        {panel.note && <p className="mt-1 text-[11px] text-muted">{panel.note}</p>}
      </div>
    );
  }

  if (panel.kind === "tree") {
    return (
      <div>
        <Caption text={panel.caption} />
        <TreeView nodes={panel.nodes} />
      </div>
    );
  }

  const maxEnd = Math.max(...panel.items.map((it) => it.end), 1);
  return (
    <div>
      <Caption text={panel.caption} />
      <div className="space-y-1.5">
        {panel.items.map((it, i) => (
          <div key={i} className="relative h-6 rounded bg-slate-900">
            <span
              className={cn("absolute top-0 flex h-6 items-center rounded border px-1.5 font-mono text-[10px]", TONE[it.tone ?? "idle"])}
              style={{ left: `${(it.start / maxEnd) * 100}%`, width: `${Math.max(12, ((it.end - it.start) / maxEnd) * 100)}%` }}
            >
              {it.label ?? `[${it.start},${it.end}]`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
