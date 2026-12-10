import type { Metadata } from "next";
import { ReviewView } from "@/components/result/review-view";
import { allAttemptIds } from "@/lib/mock/attempts";

export const metadata: Metadata = { title: "Pembahasan" };
export const dynamicParams = false;
export const generateStaticParams = () => allAttemptIds.map((attemptId) => ({ attemptId }));

export default async function Page({ params }: { params: Promise<{ attemptId: string }> }) {
  return <ReviewView attemptId={(await params).attemptId} />;
}
