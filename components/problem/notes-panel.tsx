"use client";

import { useEffect, useRef, useState } from "react";
import { saveNotes } from "@/lib/progress/store";

/** Auto-saving notes. Mount with a `key` that changes once storage hydrates. */
export function NotesPanel({ slug, initial }: { slug: string; initial: string }) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(true);
  const latest = useRef(value);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    latest.current = value;
  }, [value]);

  // flush pending edits when leaving the page
  useEffect(
    () => () => {
      if (timer.current) {
        window.clearTimeout(timer.current);
        saveNotes(slug, latest.current);
      }
    },
    [slug],
  );

  function onChange(next: string) {
    setValue(next);
    setSaved(false);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      saveNotes(slug, next);
      setSaved(true);
    }, 500);
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-tight">Notes</h3>
        <span className="text-[11px] text-subtle" role="status">
          {saved ? "Saved" : "Saving…"}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
        rows={6}
        placeholder="What tripped you up? Write the trigger phrase in your own words…"
        aria-label="Notes"
        className="w-full resize-y rounded-lg border border-border bg-bg px-3 py-2.5 text-sm leading-6 text-fg outline-none placeholder:text-subtle focus:border-accent/60"
      />
    </div>
  );
}
