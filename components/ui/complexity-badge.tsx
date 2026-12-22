import { complexityTone, TONE_CLASS } from "@/lib/complexity";
import { cn } from "@/lib/utils";

/** Color-coded Big-O pill: O(1) green, O(log n) blue, O(n) yellow, anything heavier orange. */
export function ComplexityBadge({ value, className }: { value: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-medium leading-5",
        TONE_CLASS[complexityTone(value)],
        className,
      )}
    >
      {value}
    </span>
  );
}

export function ComplexityLegend({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2 text-[11px] text-subtle", className)}>
      <ComplexityBadge value="O(1)" />
      <ComplexityBadge value="O(log n)" />
      <ComplexityBadge value="O(n)" />
      <ComplexityBadge value="O(n log n)" />
    </div>
  );
}
