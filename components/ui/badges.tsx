import type { Difficulty } from "@/data/types";
import type { Status } from "@/lib/srs";
import { cn } from "@/lib/utils";
import { BoltIcon } from "./icons";

const DIFF_STYLE: Record<Difficulty, string> = {
  Easy: "text-easy bg-easy/10 border-easy/20",
  Medium: "text-medium bg-medium/10 border-medium/20",
  Hard: "text-hard bg-hard/10 border-hard/20",
};

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none",
        DIFF_STYLE[difficulty],
        className,
      )}
    >
      {difficulty}
    </span>
  );
}

const STATUS_LABEL: Record<Status, string> = {
  unseen: "Unseen",
  struggled: "Struggled",
  mastered: "Mastered",
};

const STATUS_STYLE: Record<Status, string> = {
  unseen: "text-subtle bg-transparent border-border",
  struggled: "text-struggled bg-struggled/10 border-struggled/25",
  mastered: "text-mastered bg-mastered/10 border-mastered/25",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none",
        STATUS_STYLE[status],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "mastered" ? "bg-mastered" : status === "struggled" ? "bg-struggled" : "bg-subtle/60",
        )}
      />
      {STATUS_LABEL[status]}
    </span>
  );
}

/** The "Pattern Trigger" pill shown on every category. */
export function TriggerBadge({ text, className }: { text: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 text-xs font-medium text-[#c9c0ff]",
        className,
      )}
      title="Pattern Trigger"
    >
      <BoltIcon width={12} height={12} className="shrink-0 text-accent" />
      <span className="truncate">{text}</span>
    </span>
  );
}

export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-[5px] border border-border-strong bg-elevated px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-muted",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
