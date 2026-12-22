import { FILL_MARKER } from "@/data/patterns";

export interface RenderedTemplate {
  code: string;
  /** 1-based line numbers (in `code`) of the lines that change per problem. */
  fillLines: number[];
}

/** Index of the `#` that starts a Python comment on this line, ignoring `#` inside strings. */
function commentStart(line: string): number {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "#") {
      return i;
    }
  }
  return -1;
}

/**
 * Prepare a skeleton for display.
 *  - hideComments=false: show everything, and mark lines whose comment contains FILL THIS IN.
 *  - hideComments=true: strip every comment (self-test mode) but still mark the fill lines,
 *    so you can see WHICH lines change without being told what to write.
 */
export function renderTemplate(skeleton: string, hideComments: boolean): RenderedTemplate {
  const out: string[] = [];
  const fillLines: number[] = [];

  for (const raw of skeleton.replace(/^\n+|\s+$/g, "").split("\n")) {
    const at = commentStart(raw);
    const comment = at >= 0 ? raw.slice(at) : "";
    const isFill = comment.includes(FILL_MARKER);

    if (!hideComments) {
      out.push(raw);
      if (isFill) fillLines.push(out.length);
      continue;
    }

    if (at < 0) {
      out.push(raw);
      continue;
    }
    const code = raw.slice(0, at).replace(/\s+$/, "");
    if (code.trim() === "") continue; // comment-only line disappears entirely
    out.push(code);
    if (isFill) fillLines.push(out.length);
  }

  return { code: out.join("\n"), fillLines };
}
