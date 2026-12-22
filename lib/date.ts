/**
 * Calendar-day helpers. Review due dates are stored as local `YYYY-MM-DD`
 * strings: they're DB-friendly, sort lexicographically and avoid
 * "due at 9:13 PM tomorrow" surprises — a problem is simply due *that day*.
 */

export type DateKey = string; // "YYYY-MM-DD"

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function toDateKey(d: Date): DateKey {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey(): DateKey {
  return toDateKey(new Date());
}

export function parseDateKey(key: DateKey): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: DateKey, days: number): DateKey {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

/** Whole days from `a` to `b` (positive when b is after a). */
export function diffDays(a: DateKey, b: DateKey): number {
  const ms = parseDateKey(b).getTime() - parseDateKey(a).getTime();
  return Math.round(ms / 86_400_000);
}

export function formatDue(due: DateKey, today: DateKey): string {
  const d = diffDays(today, due);
  if (d < -1) return `${-d} days overdue`;
  if (d === -1) return "1 day overdue";
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `Due in ${d} days`;
}
