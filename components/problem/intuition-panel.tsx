import type { ProblemContent } from "@/data/types";
import { cn } from "@/lib/utils";
import { RichText } from "../ui/rich-text";

function Block({
  step,
  title,
  children,
  tone = "default",
}: {
  step: string;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "bad" | "aha";
}) {
  return (
    <section
      className={cn(
        "rounded-xl border p-5",
        tone === "aha"
          ? "border-accent/40 bg-gradient-to-br from-accent-soft to-transparent"
          : tone === "bad"
            ? "border-hard/20 bg-hard/[0.04]"
            : "border-border bg-surface",
      )}
    >
      <div className="mb-2.5 flex items-center gap-2.5">
        <span
          className={cn(
            "grid h-5 w-5 place-items-center rounded-full text-[11px] font-semibold",
            tone === "aha" ? "bg-accent text-white" : "bg-elevated text-muted",
          )}
        >
          {step}
        </span>
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="text-[15px] leading-7 text-fg/85">{children}</p>
    </section>
  );
}

export function IntuitionPanel({ intuition }: { intuition: ProblemContent["intuition"] }) {
  return (
    <div className="space-y-3">
      <Block step="1" title="The brute-force instinct">
        <RichText text={intuition.bruteForce} />
      </Block>
      <Block step="2" title="Why it fails" tone="bad">
        <RichText text={intuition.whyItFails} />
      </Block>
      <Block step="✦" title="The “Aha!” trick" tone="aha">
        <RichText text={intuition.aha} />
      </Block>
      <Block step="3" title="The mental shift">
        <RichText text={intuition.mentalShift} />
      </Block>
    </div>
  );
}
