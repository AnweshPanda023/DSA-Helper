import type { Metadata } from "next";
import { PatternsExplorer } from "@/components/patterns/patterns-explorer";

export const metadata: Metadata = { title: "Patterns" };

export default function PatternsPage() {
  return <PatternsExplorer />;
}
