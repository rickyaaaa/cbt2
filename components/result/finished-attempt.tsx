"use client";

import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { RequireAuth } from "@/components/auth/require-auth";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import type { Attempt } from "@/lib/mock/attempts";
import { getTryout, type Tryout } from "@/lib/mock/tryouts";
import { useAttemptStore } from "@/lib/store/attempt-store";

interface Props {
  attemptId: string;
  children: (attempt: Attempt, tryout: Tryout) => React.ReactNode;
}

function Loader({ attemptId, children }: Props) {
  const attempt = useAttemptStore((s) => s.attempts.find((a) => a.id === attemptId));
  const tryout = attempt && getTryout(attempt.tryoutId);

  if (!attempt || !tryout) {
    return (
      <EmptyState icon={FileQuestion} title="Hasil tidak ditemukan" text="Hasil tryout hanya tersimpan di perangkat yang dipakai mengerjakan.">
        <Button asChild><Link href="/activity">Ke Aktivitas</Link></Button>
      </EmptyState>
    );
  }
  if (attempt.submittedAt === null) {
    return (
      <EmptyState icon={FileQuestion} title="Tryout belum selesai" text="Kumpulkan jawabanmu dulu untuk melihat hasilnya.">
        <Button asChild><Link href={`/exam/${tryout.id}`}>Lanjutkan</Link></Button>
      </EmptyState>
    );
  }
  return children(attempt, tryout);
}

/** Memuat percobaan yang sudah dikumpulkan; menangani tamu, data hilang, dan yang belum selesai. */
export function FinishedAttempt(props: Props) {
  return <RequireAuth><Loader {...props} /></RequireAuth>;
}
