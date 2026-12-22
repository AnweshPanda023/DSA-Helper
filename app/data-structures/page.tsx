import type { Metadata } from "next";
import { DsExplorer } from "@/components/ds/ds-explorer";

export const metadata: Metadata = { title: "Data Structures" };

export default function DataStructuresPage() {
  return <DsExplorer />;
}
