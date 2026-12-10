"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { getExamQuestions } from "@/lib/mock/questions";
import { getRanking } from "@/lib/ranking";
import { calculateScore } from "@/lib/scoring";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { useAttemptStore } from "@/lib/store/attempt-store";
import { cn } from "@/lib/utils";

export function RankingTable({ tryoutId }: { tryoutId: string }) {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  const attempts = useAttemptStore((s) => s.attempts);
  if (!hydrated) return <Skeleton className="h-96" />;

  // attempts terurut terbaru di depan, sama dengan yang tampil di halaman hasil terakhir.
  const latest = user && attempts.find((a) => a.tryoutId === tryoutId && a.submittedAt !== null);
  const rows = getRanking(
    tryoutId,
    latest ? { name: user.name, city: user.city, score: calculateScore(getExamQuestions(tryoutId), latest.answers) } : undefined,
  );
  const position = rows.findIndex((r) => r.isUser) + 1;

  return (
    <>
      <p className="mb-3 text-sm">
        {position > 0 ? <>Posisimu <strong>#{position}</strong> dari {rows.length} peserta, dari percobaan terakhir.</> : "Kerjakan tryout ini untuk melihat posisimu."}
      </p>
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left text-xs">
            <tr>
              <th className="py-2 pl-4">#</th>
              <th className="px-2 py-2">Peserta</th>
              <th className="px-2 py-2 text-right">Skor</th>
              <th className="py-2 pr-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r, i) => (
              <tr key={`${r.name}-${r.isUser}`} className={cn(r.isUser && "bg-primary-soft")} aria-current={r.isUser ? "true" : undefined}>
                <td className="py-3 pl-4 font-bold tabular-nums">{i + 1}</td>
                <td className="px-2 py-3">
                  <span className="font-semibold">{r.name}{r.isUser && " (kamu)"}</span>
                  <span className="block text-xs text-muted-foreground">{r.city}</span>
                </td>
                <td className="px-2 py-3 text-right">
                  <span className="font-bold tabular-nums">{r.total}</span>
                  <span className="block text-xs whitespace-nowrap text-muted-foreground tabular-nums">{r.byCategory.TWK} / {r.byCategory.TIU} / {r.byCategory.TKP}</span>
                </td>
                <td className={cn("py-3 pr-4 text-right text-xs font-bold", r.passed ? "text-success" : "text-danger")}>{r.passed ? "Lulus" : "Belum"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="mt-2 text-xs text-muted-foreground">Rincian skor berurutan TWK / TIU / TKP. Semua peserta lain adalah data contoh.</p>
    </>
  );
}
