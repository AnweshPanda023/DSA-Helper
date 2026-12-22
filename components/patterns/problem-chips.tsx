"use client";

import Link from "next/link";
import { useProblems } from "../problems-provider";

/** Compact links to example problems (resolved from the shared catalog). */
export function ProblemChips({ slugs }: { slugs: string[] }) {
  const { bySlug } = useProblems();
  return (
    <div className="flex flex-wrap gap-1.5">
      {slugs.map((slug) => {
        const p = bySlug.get(slug);
        if (!p) return null;
        return (
          <Link
            key={slug}
            href={`/problems/${slug}`}
            className="max-w-full truncate rounded-md border border-border bg-bg/60 px-2 py-1 text-xs text-muted transition hover:border-accent/50 hover:text-fg"
          >
            {p.title}
            {p.hasContent && <span className="ml-1.5 text-accent">●</span>}
          </Link>
        );
      })}
    </div>
  );
}
