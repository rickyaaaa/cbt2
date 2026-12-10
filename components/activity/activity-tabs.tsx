"use client";

import Link from "next/link";
import { ClipboardList, PencilLine, Video } from "lucide-react";
import { ScoreChart } from "@/components/activity/score-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { examConfig } from "@/config/exam";
import { getExamQuestions } from "@/lib/mock/questions";
import { getTryout } from "@/lib/mock/tryouts";
import { calculateScore } from "@/lib/scoring";
import { useAttemptStore } from "@/lib/store/attempt-store";
import { usePracticeStore } from "@/lib/store/practice-store";
import { formatDate } from "@/lib/utils";

function TryoutHistory() {
  const attempts = useAttemptStore((s) => s.attempts);
  if (attempts.length === 0) {
    return (
      <EmptyState icon={ClipboardList} title="Belum ada tryout" text="Kerjakan satu tryout gratis untuk melihat skor awalmu.">
        <Button asChild><Link href="/tryout">Mulai tryout pertamamu</Link></Button>
      </EmptyState>
    );
  }

  const rows = attempts.map((attempt) => ({
    attempt,
    name: getTryout(attempt.tryoutId)?.name ?? "Tryout",
    score: calculateScore(getExamQuestions(attempt.tryoutId), attempt.answers),
  }));
  const finished = rows.filter((r) => r.attempt.submittedAt !== null);

  return (
    <div className="space-y-4">
      {finished.length > 1 && (
        <Card className="p-4">
          <ScoreChart
            data={finished.slice(0, 6).reverse().map(({ attempt, name, score }) => ({
              id: attempt.id, name, total: score.total, date: formatDate(attempt.startedAt),
            }))}
          />
        </Card>
      )}
      <ul className="space-y-3 classic:lg:grid classic:lg:grid-cols-2 classic:lg:gap-3 classic:lg:space-y-0">
        {rows.map(({ attempt, name, score }) => {
          const done = attempt.submittedAt !== null;
          return (
            <li key={attempt.id}>
              <Card className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold">{name}</h2>
                    <p className="text-xs text-muted-foreground">{formatDate(attempt.startedAt)}</p>
                  </div>
                  <Badge tone={!done ? "warning" : score.passed ? "success" : "danger"}>
                    {!done ? "Belum selesai" : score.passed ? "Lulus" : "Belum Lulus"}
                  </Badge>
                </div>
                {done ? (
                  <>
                    <p className="mt-3 text-2xl font-extrabold tabular-nums">
                      {score.total} <span className="text-sm font-medium text-muted-foreground">dari {examConfig.maxScore}</span>
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <Button asChild><Link href={`/result/${attempt.id}`}>Lihat Hasil</Link></Button>
                      <Button asChild variant="outline"><Link href={`/review/${attempt.id}`}>Pembahasan</Link></Button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-3 text-sm">{Object.keys(attempt.answers).length} dari {examConfig.totalQuestions} soal dijawab</p>
                    <Button asChild className="mt-3 w-full"><Link href={`/exam/${attempt.tryoutId}`}>Lanjutkan</Link></Button>
                  </>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PracticeHistory() {
  const results = usePracticeStore((s) => s.results);
  if (results.length === 0) {
    return (
      <EmptyState icon={PencilLine} title="Belum ada latihan" text="Sepuluh soal per sesi, jawabannya langsung dibahas.">
        <Button asChild><Link href="/latsol">Mulai latihan</Link></Button>
      </EmptyState>
    );
  }
  return (
    <Card className="divide-y">
      {results.map((r) => (
        <div key={r.id} className="flex items-center justify-between gap-3 p-4">
          <p className="text-sm"><span className="block font-bold">{r.subtopic}</span><span className="text-muted-foreground">{r.category}, {formatDate(r.finishedAt)}</span></p>
          <p className="font-extrabold tabular-nums">{r.score} <span className="text-sm font-medium text-muted-foreground">/ {r.maxScore}</span></p>
        </div>
      ))}
    </Card>
  );
}

function ClassHistory() {
  const classes = usePracticeStore((s) => s.joinedClasses);
  if (classes.length === 0) {
    return (
      <EmptyState icon={Video} title="Belum ada kelas yang diikuti" text="Dua sesi setiap malam, 19.00 sampai 21.00 WIB.">
        <Button asChild><Link href="/live-class">Lihat jadwal</Link></Button>
      </EmptyState>
    );
  }
  return (
    <Card className="divide-y">
      {classes.map((c) => (
        <p key={c.id} className="p-4 text-sm"><span className="block font-bold">{c.title}</span><span className="text-muted-foreground">Bergabung {formatDate(c.joinedAt)}</span></p>
      ))}
    </Card>
  );
}

export function ActivityTabs() {
  return (
    <Tabs defaultValue="tryout" className="modern:-mt-4">
      <TabsList aria-label="Aktivitas">
        <TabsTrigger value="tryout">Tryout</TabsTrigger>
        <TabsTrigger value="latsol">Latsol</TabsTrigger>
        <TabsTrigger value="live">Live Class</TabsTrigger>
      </TabsList>
      <TabsContent value="tryout"><TryoutHistory /></TabsContent>
      <TabsContent value="latsol">
        <PracticeHistory />
      </TabsContent>
      <TabsContent value="live">
        <ClassHistory />
      </TabsContent>
    </Tabs>
  );
}
