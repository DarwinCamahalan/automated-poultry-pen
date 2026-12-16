import type { Metadata } from "next";
import { HistoryGrid } from "@/components/history/history-grid";

export const metadata: Metadata = { title: "Line Charts" };

export default function GraphsPage() {
  return <HistoryGrid />;
}
