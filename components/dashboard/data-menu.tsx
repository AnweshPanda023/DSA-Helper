"use client";

import { useRef, useState } from "react";
import { exportProgress, importProgress, resetAll } from "@/lib/progress/store";

/** Backup / restore / wipe — handy before the storage layer moves to a database. */
export function DataMenu() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  function download() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `patternforge-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Exported.");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const ok = importProgress(await file.text());
    setMessage(ok ? "Progress imported." : "That file isn't a valid PatternForge export.");
  }

  function reset() {
    if (window.confirm("Erase ALL progress, ratings and notes? This cannot be undone.")) {
      resetAll();
      setMessage("All progress erased.");
    }
  }

  const btn =
    "rounded-md border border-border min-h-11 px-3 py-1.5 text-xs text-muted md:min-h-0 transition hover:border-border-strong hover:text-fg";

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-subtle">
      <span>Your data (stored in this browser):</span>
      <button className={btn} onClick={download}>Export JSON</button>
      <button className={btn} onClick={() => fileRef.current?.click()}>Import</button>
      <button className={`${btn} hover:!border-hard/50 hover:!text-hard`} onClick={reset}>Reset all</button>
      <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={onFile} />
      {message && <span role="status" className="text-muted">{message}</span>}
    </div>
  );
}
