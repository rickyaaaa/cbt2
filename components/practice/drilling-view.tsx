"use client";

import { useState } from "react";
import { subtopicsOf } from "@/components/practice/latsol-view";
import { PracticeSession } from "@/components/practice/practice-session";
import { PageTitle } from "@/components/shell/page-title";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CATEGORIES } from "@/config/exam";
import { questions, type Question } from "@/lib/mock/questions";
import { useHydrated } from "@/lib/store/app-store";
import { usePracticeStore } from "@/lib/store/practice-store";

const packs = CATEGORIES.flatMap((category) =>
  subtopicsOf(category).map((subtopic) => ({
    category,
    subtopic,
    questions: questions.filter((q) => q.category === category && q.subtopic === subtopic),
  })),
);

export function DrillingView() {
  const hydrated = useHydrated();
  const drilled = usePracticeStore((s) => s.drilled);
  const markDrilled = usePracticeStore((s) => s.markDrilled);
  const [session, setSession] = useState<{ title: string; questions: Question[] } | null>(null);

  if (session) {
    return <PracticeSession title={session.title} questions={session.questions} onAnswer={(q) => markDrilled(q.id)} onExit={() => setSession(null)} />;
  }

  return (
    <>
      <PageTitle title="Drilling Soal" text="Habiskan satu subtopik sampai tuntas. Kemajuanmu tersimpan." back="/" />
      <ul className="space-y-3">
        {packs.map((p) => {
          const left = p.questions.filter((q) => !hydrated || !drilled.includes(q.id));
          const finished = p.questions.length - left.length;
          const complete = left.length === 0;
          return (
            <li key={`${p.category}-${p.subtopic}`}>
              <Card className="p-4">
                <div className="flex items-center justify-between gap-3"><h2 className="font-bold">{p.subtopic}</h2><Badge>{p.category}</Badge></div>
                <p className="mt-1 mb-3 text-sm text-muted-foreground">{finished} dari {p.questions.length} soal selesai</p>
                <Progress value={finished} max={p.questions.length} label={`Kemajuan ${p.subtopic}`} />
                <Button variant={complete ? "outline" : "soft"} className="mt-4 w-full"
                  onClick={() => { setSession({ title: p.subtopic, questions: complete ? p.questions : left }); window.scrollTo({ top: 0 }); }}>
                  {complete ? "Ulangi" : finished > 0 ? "Lanjutkan" : "Mulai"}
                </Button>
              </Card>
            </li>
          );
        })}
      </ul>
    </>
  );
}
