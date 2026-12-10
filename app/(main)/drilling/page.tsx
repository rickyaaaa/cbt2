import type { Metadata } from "next";
import { DrillingView } from "@/components/practice/drilling-view";

export const metadata: Metadata = { title: "Drilling Soal" };

export default function DrillingPage() {
  return (
    <DrillingView />
  );
}
