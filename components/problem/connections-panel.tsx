"use client";

import Link from "next/link";
import type { Difficulty } from "@/data/types";
import { getStatus } from "@/lib/progress/selectors";
import { useProgress } from "@/lib/progress/store";
import { DifficultyBadge, StatusBadge } from "../ui/badges";
import { ArrowRightIcon } from "../ui/icons";
import { RichText } from "../ui/rich-text";

export interface ResolvedConnection {
  slug: string;
  title: string;
  difficulty: Difficulty;
  hasContent: boolean;
  sameTemplate: string;
  whatChanged: string;
}

export function ConnectionsPanel({ connections, patternName }: { connections: ResolvedConnection[]; patternName: string }) {
  const { data } = useProgress();

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        Same template, different twist. Seeing <span className="text-fg">what changes</span> is what builds
        pattern recognition for <span className="text-fg">{patternName}</span>.
      </p>
      {connections.map((c) => (
        <Link
          key={c.slug}
          href={`/problems/${c.slug}`}
          className="group block rounded-xl border border-border bg-surface p-5 transition hover:border-border-strong hover:bg-hover/40"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <h3 className="text-[15px] font-semibold tracking-tight">{c.title}</h3>
            <DifficultyBadge difficulty={c.difficulty} />
            <StatusBadge status={getStatus(data.problems[c.slug])} />
            {c.hasContent && (
              <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-[#c9c0ff]">Lesson</span>
            )}
            <ArrowRightIcon className="ml-auto text-subtle transition group-hover:translate-x-0.5 group-hover:text-fg" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-subtle">Same template</div>
              <p className="text-sm leading-6 text-fg/85">
                <RichText text={c.sameTemplate} />
              </p>
            </div>
            <div>
              <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-accent">What changed</div>
              <p className="text-sm leading-6 text-fg/85">
                <RichText text={c.whatChanged} />
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
