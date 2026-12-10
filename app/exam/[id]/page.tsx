import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RequireAuth } from "@/components/auth/require-auth";
import { ExamRoom } from "@/components/exam/exam-room";
import { getTryout, tryouts } from "@/lib/mock/tryouts";

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = { title: "Ujian" };
export const dynamicParams = false;
export const generateStaticParams = () => tryouts.map(({ id }) => ({ id }));

export default async function ExamPage({ params }: Props) {
  const tryout = getTryout((await params).id);
  if (!tryout) notFound();
  return (
    <RequireAuth>
      <ExamRoom tryout={tryout} />
    </RequireAuth>
  );
}
