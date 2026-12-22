import type { Category } from "@/data/types";
import { ExternalIcon } from "../ui/icons";
import { TriggerBadge } from "../ui/badges";

/** Shown for problems that are in the catalog but not fully authored yet. */
export function StubPanel({ category, leetcodeUrl, categoryFile }: { category: Category; leetcodeUrl: string; categoryFile: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border-strong bg-surface/40 p-6">
      <h2 className="text-base font-semibold tracking-tight">Deep-dive lesson coming soon</h2>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        This problem is tracked (ratings, notes and spaced repetition all work) but its hints, intuition,
        pseudocode and solution haven&apos;t been written yet.
      </p>

      <div className="mt-5 space-y-2 rounded-lg border border-border bg-bg/50 p-4">
        <div className="text-[11px] font-medium uppercase tracking-wider text-subtle">Meanwhile: the category pattern</div>
        <TriggerBadge text={category.trigger} />
        <p className="text-sm leading-6 text-muted">{category.description}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white transition hover:brightness-110"
        >
          Solve on LeetCode <ExternalIcon width={14} height={14} />
        </a>
        <span className="text-xs text-subtle">
          Author it by passing a <code className="font-mono">ProblemContent</code> in{" "}
          <code className="font-mono">{categoryFile}</code>.
        </span>
      </div>
    </div>
  );
}
