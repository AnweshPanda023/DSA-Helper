import Link from "next/link";
import type { ProblemMeta } from "@/data/types";
import { formatDue } from "@/lib/date";
import type { Status } from "@/lib/srs";
import { RATING_META, type Rating } from "@/lib/srs";
import { cn } from "@/lib/utils";
import { DifficultyBadge } from "../ui/badges";
import { CheckIcon } from "../ui/icons";

function StatusDot({ status }: { status: Status }) {
  if (status === "mastered") {
    return (
      <span className="grid h-4 w-4 place-items-center rounded-full bg-mastered/15 text-mastered" title="Mastered">
        <CheckIcon width={10} height={10} strokeWidth={3} />
      </span>
    );
  }
  if (status === "struggled") {
    return (
      <span className="grid h-4 w-4 place-items-center rounded-full border border-struggled/60" title="Struggled">
        <span className="h-1.5 w-1.5 rounded-full bg-struggled" />
      </span>
    );
  }
  return <span className="h-4 w-4 rounded-full border border-border-strong" title="Unseen" />;
}

interface Props {
  problem: ProblemMeta;
  status: Status;
  due: boolean;
  dueDate: string | null;
  today: string;
  lastRating: Rating | null;
}

export function ProblemRow({ problem, status, due, dueDate, today, lastRating }: Props) {
  return (
    <Link
      href={`/problems/${problem.slug}`}
      data-problem-row
      className="group flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-hover focus-visible:bg-hover focus-visible:outline-offset-[-2px]"
    >
      <StatusDot status={status} />
      <span className="w-10 shrink-0 font-mono text-xs text-subtle">#{problem.leetcodeId}</span>
      <span className="min-w-0 flex-1 truncate text-fg/95 group-hover:text-fg">{problem.title}</span>

      {problem.hasContent ? (
        <span className="hidden rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-[#c9c0ff] sm:inline">
          Lesson
        </span>
      ) : (
        <span className="hidden text-[11px] text-subtle/70 sm:inline">Tracker only</span>
      )}

      {lastRating && dueDate && (
        <span
          className={cn(
            "hidden shrink-0 text-xs md:inline",
            due ? "font-medium text-[#c9c0ff]" : "text-subtle",
          )}
          title={`Last rated ${RATING_META[lastRating].label}`}
        >
          {due ? "Due" : formatDue(dueDate, today).replace("Due ", "")}
        </span>
      )}
      <DifficultyBadge difficulty={problem.difficulty} className="w-[58px] justify-center" />
    </Link>
  );
}
