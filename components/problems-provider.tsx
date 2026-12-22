"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { ProblemMeta } from "@/data/types";

interface ProblemsContextValue {
  problems: ProblemMeta[];
  bySlug: Map<string, ProblemMeta>;
}

const ProblemsContext = createContext<ProblemsContextValue | null>(null);

/** Gives any client component access to the light-weight problem catalog. */
export function ProblemsProvider({ problems, children }: { problems: ProblemMeta[]; children: ReactNode }) {
  const value = useMemo(
    () => ({ problems, bySlug: new Map(problems.map((p) => [p.slug, p])) }),
    [problems],
  );
  return <ProblemsContext.Provider value={value}>{children}</ProblemsContext.Provider>;
}

export function useProblems(): ProblemsContextValue {
  const ctx = useContext(ProblemsContext);
  if (!ctx) throw new Error("useProblems must be used within <ProblemsProvider>");
  return ctx;
}
