import type { Metadata } from "next";
import { LatsolView } from "@/components/practice/latsol-view";

export const metadata: Metadata = { title: "Latsol" };

export default function LatsolPage() {
  return (
    <LatsolView />
  );
}
