import type { ReactNode } from "react";

/** High-contrast dark-mode palette for every diagram. */
export const C = {
  slate: "#334155",
  slateFill: "#1e293b",
  ink: "#f8fafc",
  muted: "#94a3b8",
  emerald: "#34d399",
  emeraldFill: "#064e3b",
  amber: "#fbbf24",
  amberFill: "#78350f",
  rose: "#fb7185",
  roseFill: "#4c0519",
  sky: "#7dd3fc",
  line: "#64748b",
} as const;

export function Svg({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="h-auto w-full" xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

export function Box({
  x,
  y,
  w,
  h,
  text,
  sub,
  tone = "slate",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  text: string;
  sub?: string;
  tone?: keyof typeof C;
}) {
  const fill = tone === "emerald" ? C.emeraldFill : tone === "amber" ? C.amberFill : tone === "rose" ? C.roseFill : C.slateFill;
  const stroke = tone === "slate" ? C.line : C[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 5)} textAnchor="middle" fill={C.ink} fontSize={13} fontFamily="ui-monospace, monospace">
        {text}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fill={C.muted} fontSize={10} fontFamily="ui-monospace, monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

export function Label({ x, y, text, fill = C.muted, size = 11, anchor = "middle" }: { x: number; y: number; text: string; fill?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size} fontFamily="ui-sans-serif, system-ui, sans-serif">
      {text}
    </text>
  );
}

export function Node({ cx, cy, r = 16, text, tone = "slate" }: { cx: number; cy: number; r?: number; text: string; tone?: keyof typeof C }) {
  const fill = tone === "emerald" ? C.emeraldFill : tone === "amber" ? C.amberFill : tone === "rose" ? C.roseFill : C.slateFill;
  const stroke = tone === "slate" ? C.line : C[tone];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text x={cx} y={cy + 4} textAnchor="middle" fill={C.ink} fontSize={12} fontFamily="ui-monospace, monospace">
        {text}
      </text>
    </g>
  );
}

/** Straight edge with an arrowhead. */
export function Arrow({ x1, y1, x2, y2, color = C.line }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const tipX = x2 - ux * 2;
  const tipY = y2 - uy * 2;
  const hx = 7;
  const hy = 3.5;
  const p1x = tipX - ux * hx + Math.cos(angle + Math.PI / 2) * hy;
  const p1y = tipY - uy * hx + Math.sin(angle + Math.PI / 2) * hy;
  const p2x = tipX - ux * hx + Math.cos(angle - Math.PI / 2) * hy;
  const p2y = tipY - uy * hx + Math.sin(angle - Math.PI / 2) * hy;
  return (
    <g>
      <line x1={x1} y1={y1} x2={tipX - ux * 6} y2={tipY - uy * 6} stroke={color} strokeWidth={1.6} />
      <polygon points={`${tipX},${tipY} ${p1x},${p1y} ${p2x},${p2y}`} fill={color} />
    </g>
  );
}

export function DiagramCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="rounded-xl border border-border bg-bg p-2.5 sm:p-3">
      <figcaption className="mb-2 px-1 text-[11px] font-medium uppercase tracking-wider text-subtle">{title}</figcaption>
      {children}
    </figure>
  );
}
