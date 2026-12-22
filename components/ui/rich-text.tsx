import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * Minimal inline markdown: `code`, **bold**, *italic*.
 * Content in /data is plain strings, so this keeps authoring simple.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
          return (
            <code
              key={i}
              className="rounded-md border border-border bg-elevated px-1.5 py-0.5 font-mono text-[0.85em] text-[#c9b8ff]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em key={i} className="italic text-fg/90">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </span>
  );
}

/** Splits on blank lines into paragraphs and renders each with RichText. */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("space-y-3", className)}>
      {text.split(/\n\n+/).map((p, i) => (
        <p key={i} className="leading-7">
          <RichText text={p} />
        </p>
      ))}
    </div>
  );
}
