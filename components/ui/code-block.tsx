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
}

export function CodeBlock({
  code,
  language = "python",
  title,
  className,
  lineNumbers,
  tone = "neutral",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const trimmed = code.replace(/^\n+|\s+$/g, "");
  const showNumbers = lineNumbers ?? trimmed.split("\n").length > 4;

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
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-subtle transition hover:bg-hover hover:text-fg"
          aria-label="Copy code"
        >
          {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>

      <Highlight theme={theme} code={trimmed} language={language}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6" tabIndex={0}>
            {tokens.map((line, i) => {
              const lineProps = getLineProps({ line });
              delete lineProps.key;
              return (
                <div key={i} {...lineProps} className="table-row">
                  {showNumbers && (
                    <span className="table-cell select-none pr-4 text-right text-xs text-subtle/70">
                      {i + 1}
                    </span>
                  )}
                  <span className="table-cell whitespace-pre">
                    {line.map((token, k) => {
                      const tokenProps = getTokenProps({ token });
                      delete tokenProps.key;
                      return <span key={k} {...tokenProps} />;
                    })}
                    {line.length === 0 && "\n"}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </figure>
  );
}
