"use client";

import Link from "next/link";
import { CircleCheck, CircleX, Trophy } from "lucide-react";
import { FinishedAttempt } from "@/components/result/finished-attempt";
import { PageTitle } from "@/components/shell/page-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CATEGORIES, examConfig } from "@/config/exam";
import type { Attempt } from "@/lib/mock/attempts";
import { getExamQuestions } from "@/lib/mock/questions";
import type { Tryout } from "@/lib/mock/tryouts";
import { getRanking } from "@/lib/ranking";
import { calculateScore } from "@/lib/scoring";
import { useAppStore } from "@/lib/store/app-store";
import { formatDate } from "@/lib/utils";

function Result({ attempt, tryout }: { attempt: Attempt; tryout: Tryout }) {
  const user = useAppStore((s) => s.user);
  const score = calculateScore(getExamQuestions(tryout.id), attempt.answers);
  const ranking = getRanking(tryout.id, { name: user?.name ?? "Kamu", city: user?.city ?? "", score });
  const rank = ranking.findIndex((r) => r.isUser) + 1;
  const missed = CATEGORIES.filter((c) => score.byCategory[c] < examConfig.categories[c].passing);

  return (
    <div className="space-y-4">
      <PageTitle title="Hasil tryout" text={`${tryout.name}, ${formatDate(attempt.startedAt)}`} back="/activity" />
      <Card className="p-5 text-center">
        <Badge tone={score.passed ? "success" : "danger"}>
          {score.passed ? <CircleCheck className="size-4" aria-hidden /> : <CircleX className="size-4" aria-hidden />}
          {score.passed ? "Lulus passing grade" : "Belum lulus passing grade"}
        </Badge>
        <p className="mt-3 text-6xl font-extrabold tracking-tight">{score.total}</p>
        <p className="text-sm text-muted-foreground">dari {examConfig.maxScore}</p>
        <p className="mt-3 text-sm">
          {score.passed ? "Ketiga kategori sudah melewati nilai minimal." : `Yang perlu ditingkatkan: ${missed.join(", ")}.`}
        </p>
      </Card>
      <ul className="grid grid-cols-3 gap-2">
        {CATEGORIES.map((c) => {
          const { passing, max } = examConfig.categories[c];
          const value = score.byCategory[c];
          const ok = value >= passing;
          return (
            <li key={c}>
              <Card className="h-full p-3">
                <p className="flex items-center justify-between text-sm font-bold">
                  {c}
                  {ok ? <CircleCheck className="size-4 text-success" role="img" aria-label="Lulus" /> : <CircleX className="size-4 text-danger" role="img" aria-label="Belum lulus" />}
                </p>
                <p className="my-1 text-2xl font-extrabold">{value}</p>
                <Progress value={value} max={max} label={`Skor ${c}`} />
                <p className="mt-2 text-xs text-muted-foreground">Minimal {passing}</p>
              </Card>
            </li>
          );
        })}
      </ul>
      <Card className="flex items-center gap-3 p-4">
        <Trophy className="size-6 text-primary" aria-hidden />
        <p><span className="text-lg font-extrabold">Peringkat #{rank}</span> <span className="text-sm text-muted-foreground">dari {ranking.length} peserta</span></p>
      </Card>
      <div className="grid grid-cols-2 gap-2">
        <Button asChild size="lg"><Link href={`/review/${attempt.id}`}>Pembahasan</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href={`/ranking/${tryout.id}`}>Ranking</Link></Button>
      </div>
    </div>
  );
}

export function ResultView({ attemptId }: { attemptId: string }) {
  return (
    <FinishedAttempt attemptId={attemptId}>
      {(attempt, tryout) => <Result attempt={attempt} tryout={tryout} />}
    </FinishedAttempt>
  );
}
