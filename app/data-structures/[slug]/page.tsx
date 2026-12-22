import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ComplexityTable } from "@/components/ds/complexity-table";
import { DifficultyBadge } from "@/components/ui/badges";
import { CodeBlock } from "@/components/ui/code-block";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { Paragraphs, RichText } from "@/components/ui/rich-text";
import { DATA_STRUCTURES, getDataStructure } from "@/data/data-structures";
import { getProblem } from "@/data/problems";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DATA_STRUCTURES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const ds = getDataStructure(slug);
  return { title: ds ? ds.name : "Data structure not found" };
}

function SectionTitle({ id, index, children }: { id: string; index: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
      <span className="font-mono text-xs text-accent">{index}</span>
      {children}
    </h2>
  );
}

const TOC = [
  { id: "mental-model", label: "Mental model" },
  { id: "implementation", label: "From scratch" },
  { id: "stdlib", label: "Standard library" },
  { id: "complexity", label: "Complexity" },
  { id: "reach-for", label: "When to reach for it" },
  { id: "practice", label: "Practice problems" },
];

export default async function DataStructurePage({ params }: Params) {
  const { slug } = await params;
  const ds = getDataStructure(slug);
  if (!ds) notFound();

  const index = DATA_STRUCTURES.findIndex((d) => d.slug === slug);
  const prev = DATA_STRUCTURES[index - 1];
  const next = DATA_STRUCTURES[index + 1];
  const practice = ds.relatedProblems.map((s) => getProblem(s)).filter((p) => p !== undefined);

  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <Link href="/data-structures" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
          <ArrowLeftIcon width={14} height={14} /> All data structures
        </Link>

        <header className="mb-10 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">{ds.name}</h1>
          <p className="mt-3 text-lg leading-8 text-muted">{ds.tagline}</p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-20 space-y-1 border-l border-border text-sm">
              {TOC.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="-ml-px block border-l border-transparent py-1 pl-4 text-muted transition hover:border-accent hover:text-fg"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-14">
            {/* 1. Mental model */}
            <section>
              <SectionTitle id="mental-model" index="01">
                Plain-English mental model
              </SectionTitle>
              <div className="space-y-4">
                <div className="rounded-xl border border-accent/30 bg-gradient-to-br from-accent-soft to-transparent p-5">
                  <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-accent">Real-world analogy</div>
                  <p className="text-[15px] leading-7 text-fg/90">
                    <RichText text={ds.mentalModel.analogy} />
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5">
                  <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-subtle">
                    Under the hood (in memory)
                  </div>
                  <Paragraphs text={ds.mentalModel.underTheHood} className="text-[15px] text-fg/85" />
                </div>
                {ds.mentalModel.diagram && (
                  <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-5 font-mono text-[12.5px] leading-6 text-muted">
                    {ds.mentalModel.diagram}
                  </pre>
                )}
              </div>
            </section>

            {/* 2. Implementation */}
            <section>
              <SectionTitle id="implementation" index="02">
                From-scratch Python implementation
              </SectionTitle>
              <div className="space-y-6">
                {ds.implementation.map((s) => (
                  <div key={s.title}>
                    <h3 className="mb-1 text-sm font-semibold">{s.title}</h3>
                    {s.description && (
                      <p className="mb-3 text-sm leading-6 text-muted">
                        <RichText text={s.description} />
                      </p>
                    )}
                    <CodeBlock code={s.code} title={s.title} />
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Stdlib */}
            <section>
              <SectionTitle id="stdlib" index="03">
                Standard-library equivalents
              </SectionTitle>
              <div className="space-y-6">
                {ds.stdlib.map((s) => (
                  <div key={s.title}>
                    <h3 className="mb-1 text-sm font-semibold">{s.title}</h3>
                    {s.description && (
                      <p className="mb-3 text-sm leading-6 text-muted">
                        <RichText text={s.description} />
                      </p>
                    )}
                    <CodeBlock code={s.code} title={s.title} />
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Complexity */}
            <section>
              <SectionTitle id="complexity" index="04">
                Operation complexity
              </SectionTitle>
              <ComplexityTable rows={ds.complexity} note={ds.complexityNote} />
            </section>

            {/* 5. Reach for it */}
            <section>
              <SectionTitle id="reach-for" index="05">
                When to reach for it
              </SectionTitle>
              <p className="mb-4 text-sm text-muted">If the problem sounds like this, think {ds.name}:</p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {ds.reachFor.map((r) => (
                  <li key={r.keyword} className="rounded-lg border border-border bg-surface px-4 py-3">
                    <div className="text-sm font-medium text-fg">{r.keyword}</div>
                    {r.why && <div className="mt-0.5 text-xs leading-5 text-muted">→ {r.why}</div>}
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Practice */}
            {practice.length > 0 && (
              <section>
                <SectionTitle id="practice" index="06">
                  Practice problems
                </SectionTitle>
                <ul className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border bg-surface">
                  {practice.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/problems/${p.slug}`}
                        className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-hover"
                      >
                        <span className="w-10 font-mono text-xs text-subtle">#{p.leetcodeId}</span>
                        <span className="flex-1">{p.title}</span>
                        {p.content && (
                          <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-[#c9c0ff]">
                            Lesson
                          </span>
                        )}
                        <DifficultyBadge difficulty={p.difficulty} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Prev / next */}
            <div className="flex items-center justify-between gap-3 border-t border-border pt-6 text-sm">
              {prev ? (
                <Link href={`/data-structures/${prev.slug}`} className="flex items-center gap-2 text-muted hover:text-fg">
                  <ArrowLeftIcon width={14} height={14} /> {prev.name}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/data-structures/${next.slug}`} className="flex items-center gap-2 text-muted hover:text-fg">
                  {next.name} <ArrowRightIcon width={14} height={14} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
