import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { DATA_STRUCTURES } from "@/data/data-structures";

export const metadata: Metadata = { title: "Data Structures" };

export default function DataStructuresPage() {
  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6">
        <header className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">Encyclopedia</p>
          <h1 className="text-4xl font-semibold tracking-tight">Data structures, in English and code</h1>
          <p className="mt-4 text-base leading-7 text-muted">
            For each structure: a real-world mental model, how it really sits in memory, a from-scratch Python
            implementation, the standard-library equivalent, a complexity table, and the problem keywords that
            should make you reach for it.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DATA_STRUCTURES.map((ds, i) => (
            <Link
              key={ds.slug}
              href={`/data-structures/${ds.slug}`}
              className="group flex flex-col rounded-xl border border-border bg-surface/60 p-5 transition hover:border-border-strong hover:bg-hover/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <ArrowRightIcon className="text-subtle transition group-hover:translate-x-0.5 group-hover:text-fg" />
              </div>
              <h2 className="text-lg font-semibold tracking-tight">{ds.name}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-6 text-muted">{ds.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ds.reachFor.slice(0, 3).map((r) => (
                  <span
                    key={r.keyword}
                    className="max-w-full truncate rounded-md border border-border bg-bg/60 px-2 py-1 text-[11px] text-muted"
                  >
                    {r.keyword}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
