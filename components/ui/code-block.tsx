"use client";

import { Highlight, type PrismTheme } from "prism-react-renderer";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon } from "./icons";

/** Dark theme tuned to the app palette. */
const theme: PrismTheme = {
  plain: { color: "#e6e8ec", backgroundColor: "transparent" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#6b7280", fontStyle: "italic" } },
    { types: ["keyword", "builtin", "operator"], style: { color: "#c4a7ff" } },
    { types: ["string", "char", "attr-value"], style: { color: "#8fe3b0" } },
    { types: ["number", "boolean", "constant"], style: { color: "#f6b26b" } },
    { types: ["function", "class-name"], style: { color: "#7cc4ff" } },
    { types: ["decorator", "annotation"], style: { color: "#f0abfc" } },
    { types: ["punctuation"], style: { color: "#9aa1ad" } },
    { types: ["variable", "property"], style: { color: "#e6e8ec" } },
  ],
};

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
  /** Show line numbers (default true for blocks over 4 lines). */
  lineNumbers?: boolean;
  /** Small coloured tag in the header, e.g. "Buggy" / "Fixed". */
  tone?: "neutral" | "bad" | "good";
  /** 1-based line numbers to highlight (e.g. the lines that change per problem). */
  highlightLines?: number[];
  /** Comment tokens containing this text are rendered in the highlight colour. */
  emphasize?: string;
  /** Hide the built-in header Copy button (when the parent provides its own). */
  hideCopy?: boolean;
}

export function CodeBlock({
  code,
  language = "python",
  title,
  className,
  lineNumbers,
  tone = "neutral",
  highlightLines,
  emphasize,
  hideCopy = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const trimmed = code.replace(/^\n+|\s+$/g, "");
  const showNumbers = lineNumbers ?? trimmed.split("\n").length > 4;
  const highlighted = highlightLines ? new Set(highlightLines) : null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <figure
      className={cn(
        "group overflow-hidden rounded-xl border bg-surface",
        tone === "bad" ? "border-hard/30" : tone === "good" ? "border-mastered/30" : "border-border",
        className,
      )}
    >
      <figcaption
        className={cn(
          "flex items-center justify-between border-b px-3.5 py-2 text-xs",
          tone === "bad" ? "border-hard/20" : tone === "good" ? "border-mastered/20" : "border-border",
        )}
      >
        <span className="flex items-center gap-2 font-medium text-muted">
          {tone !== "neutral" && (
            <span
              className={cn("h-1.5 w-1.5 rounded-full", tone === "bad" ? "bg-hard" : "bg-mastered")}
            />
          )}
          {title ?? language}
        </span>
        {!hideCopy && (
          <button
            type="button"
            onClick={copy}
            className="-my-2 flex min-h-11 items-center gap-1.5 rounded-md px-2 text-subtle md:-my-1 md:min-h-7 transition hover:bg-hover hover:text-fg"
            aria-label="Copy code"
          >
            {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
            {copied ? "Copied" : "Copy"}
          </button>
        )}
      </figcaption>

      <Highlight theme={theme} code={trimmed} language={language}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto py-4 font-mono text-[13px] leading-6" tabIndex={0}>
            <div className="table min-w-full">
            {tokens.map((line, i) => {
              const lineProps = getLineProps({ line });
              delete lineProps.key;
              const isHighlighted = highlighted?.has(i + 1) ?? false;
              return (
                <div
                  key={i}
                  {...lineProps}
                  data-highlighted={isHighlighted ? "true" : undefined}
                  className={cn("table-row", isHighlighted && "bg-medium/10")}
                >
                  <span
                    className={cn(
                      "table-cell select-none border-l-2 pl-4 pr-4 text-right align-top text-xs",
                      isHighlighted ? "border-medium text-medium/80" : "border-transparent text-subtle/70",
                      !showNumbers && "w-0 pr-0",
                    )}
                  >
                    {showNumbers ? i + 1 : ""}
                  </span>
                  <span className="table-cell whitespace-pre pr-4">
                    {line.map((token, k) => {
                      const tokenProps = getTokenProps({ token });
                      delete tokenProps.key;
                      const isMarker = emphasize && token.types.includes("comment") && token.content.includes(emphasize);
                      return (
                        <span
                          key={k}
                          {...tokenProps}
                          style={isMarker ? { color: "#fbbf24", fontStyle: "normal", fontWeight: 600 } : tokenProps.style}
                        />
                      );
                    })}
                    {line.length === 0 && "\n"}
                  </span>
                </div>
              );
            })}
            </div>
          </pre>
        )}
      </Highlight>
    </figure>
  );
}
