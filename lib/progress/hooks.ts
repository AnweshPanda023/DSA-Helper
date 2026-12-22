"use client";

import { useMemo } from "react";
import { useProblems } from "@/components/problems-provider";
import { todayKey } from "../date";
import { getDueQueue } from "./selectors";
import { useProgress } from "./store";

/** Problems due for review today (most overdue first). */
export function useDueQueue() {
  const { data, hydrated } = useProgress();
  const { problems } = useProblems();
  const today = todayKey();
  const queue = useMemo(() => getDueQueue(data, problems, today), [data, problems, today]);
  return { queue, hydrated, today };
}
