import { TEMPLATES } from "@/data/patterns/templates";
import { CodeBlock } from "../ui/code-block";

export function TemplatesSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
      <nav aria-label="Templates" className="hidden lg:block">
        <ul className="sticky top-32 space-y-0.5 border-l border-border text-sm">
          {TEMPLATES.map((t) => (
            <li key={t.id}>
              <a
                href={`#tpl-${t.id}`}
                className="-ml-px block border-l border-transparent py-1 pl-4 text-muted transition hover:border-accent hover:text-fg"
              >
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="min-w-0 space-y-12">
        {TEMPLATES.map((t) => (
          <article key={t.id} id={`tpl-${t.id}`} className="scroll-mt-28">
            <header className="mb-4">
              <h3 className="text-xl font-semibold tracking-tight">{t.name}</h3>
              <p className="mt-1.5 max-w-3xl text-[15px] leading-7 text-muted">{t.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-muted">
                  time {t.time}
                </span>
                <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-muted">
                  space {t.space}
                </span>
              </div>
            </header>

            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-subtle">Use it when</div>
                <ul className="space-y-1.5 text-sm leading-6 text-fg/85">
                  {t.whenToUse.map((w) => (
                    <li key={w} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-subtle">Customise</div>
                <ul className="space-y-1.5 text-sm leading-6 text-fg/85">
                  {t.customize.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-medium" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <CodeBlock code={t.code} title={`${t.id}.py`} />
          </article>
        ))}
      </div>
    </div>
  );
}
