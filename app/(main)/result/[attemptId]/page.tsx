import type { Metadata } from "next";
import { ResultView } from "@/components/result/result-view";
import { allAttemptIds } from "@/lib/mock/attempts";

export const metadata: Metadata = { title: "Hasil Tryout" };
export const dynamicParams = false;
export const generateStaticParams = () => allAttemptIds.map((attemptId) => ({ attemptId }));

export default async function Page({ params }: { params: Promise<{ attemptId: string }> }) {
  return <ResultView attemptId={(await params).attemptId} />;
}
