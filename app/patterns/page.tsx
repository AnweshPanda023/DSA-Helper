import type { Metadata } from "next";
import { DecisionTree } from "@/components/patterns/decision-tree";
import { LookupTable } from "@/components/patterns/lookup-table";
import { TemplatesSection } from "@/components/patterns/templates-section";

export const metadata: Metadata = { title: "Pattern Cheat Sheet" };

const SECTIONS = [
  { id: "lookup", label: "If the problem says…" },
  { id: "decision-tree", label: "Decision tree" },
  { id: "templates", label: "Code templates" },
];

export default function PatternsPage() {
  return (
    <div className="bg-glow">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">Cheat sheet</p>
          <h1 className="text-4xl font-semibold tracking-tight">Recognise the pattern in 30 seconds</h1>
          <p className="mt-4 text-base leading-7 text-muted">
            Look up the clue, walk the decision tree, then copy the matching Python template and customise the
            three or four lines that change.
          </p>
        </header>

        <nav
          aria-label="Sections"
          className="sticky top-14 z-30 -mx-4 mb-10 flex gap-1 overflow-x-auto border-y border-border bg-bg/90 px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6"
        >
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-md px-3 py-1.5 text-sm text-muted transition hover:bg-hover hover:text-fg"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <section id="lookup" className="mb-16 scroll-mt-32">
          <h2 className="mb-1 text-2xl font-semibold tracking-tight">If the problem says X → try Y</h2>
          <p className="mb-5 text-sm text-muted">Search by keyword or filter by category.</p>
          <LookupTable />
        </section>

        <section id="decision-tree" className="mb-16 scroll-mt-32">
          <h2 className="mb-1 text-2xl font-semibold tracking-tight">Decision tree</h2>
          <p className="mb-5 text-sm text-muted">Answer a few questions about the input and goal. Use number keys to move fast.</p>
          <DecisionTree />
        </section>

        <section id="templates" className="scroll-mt-32">
          <h2 className="mb-1 text-2xl font-semibold tracking-tight">Reusable Python templates</h2>
          <p className="mb-8 text-sm text-muted">Battle-tested skeletons with the tricky lines commented.</p>
          <TemplatesSection />
        </section>
      </div>
    </div>
  );
}
