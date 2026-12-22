import { cn } from "@/lib/utils";

interface Props {
  total: number;
  mastered: number;
  struggled?: number;
  className?: string;
  height?: "sm" | "md";
  label?: string;
}

/** Segmented bar: mastered (green) + struggled (amber) out of total. */
export function ProgressBar({ total, mastered, struggled = 0, className, height = "sm", label }: Props) {
  const pct = (n: number) => (total === 0 ? 0 : (n / total) * 100);
  return (
    <div
      role="progressbar"
      aria-label={label ?? "Mastery"}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={mastered}
      className={cn(
        "flex w-full overflow-hidden rounded-full bg-elevated ring-1 ring-inset ring-border",
        height === "sm" ? "h-1.5" : "h-2.5",
        className,
      )}
    >
      <div className="bg-mastered transition-[width] duration-500" style={{ width: `${pct(mastered)}%` }} />
      <div className="bg-struggled/80 transition-[width] duration-500" style={{ width: `${pct(struggled)}%` }} />
    </div>
  );
}
