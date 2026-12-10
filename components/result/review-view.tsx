"use client";

import { useState } from "react";
import { Check, ListChecks, X } from "lucide-react";
import { FinishedAttempt } from "@/components/result/finished-attempt";
import { PageTitle } from "@/components/shell/page-title";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Attempt } from "@/lib/mock/attempts";
import { getExamQuestions, type Question } from "@/lib/mock/questions";
import type { Tryout } from "@/lib/mock/tryouts";
import { cn } from "@/lib/utils";

const filters = ["Semua", "Salah", "Kosong", "Ragu"] as const;
type Filter = (typeof filters)[number];

function matches(filter: Filter, q: Question, attempt: Attempt) {
  const selected = attempt.answers[q.id];
  if (filter === "Salah") return q.category !== "TKP" && selected !== undefined && selected !== q.answer;
  if (filter === "Kosong") return selected === undefined;
  if (filter === "Ragu") return attempt.flagged.includes(q.id);
  return true;
}

function QuestionReview({ q, number, selected, flagged }: { q: Question; number: number; selected?: number; flagged: boolean }) {
  const isTkp = q.category === "TKP";
  const points = selected === undefined ? 0 : q.options[selected].points;
  const letter = (i: number) => String.fromCharCode(65 + i);
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto font-bold">Soal {number}</h2>
        <Badge>{q.category}, {q.subtopic}</Badge>
        {flagged && <Badge tone="accent">Ragu</Badge>}
      </div>
      <p className="mt-3 text-sm leading-relaxed">{q.text}</p>
      <ul className="mt-3 space-y-2">
        {q.options.map((o, i) => {
          const best = i === q.answer;
          const mine = i === selected;
          const wrong = mine && !best && !isTkp;
          return (
            <li key={i} className={cn(
              "flex gap-2 rounded-[10px] border p-3 text-sm",
              mine && isTkp && "border-primary bg-primary-soft",
              wrong && "border-danger bg-danger-soft",
              best && "border-success bg-success-soft",
            )}>
              <span className="font-bold">{letter(i)}.</span>
              <span className="flex-1">
                {o.text}
                {(mine || best) && (
                  <span className="mt-1 block text-xs font-bold">
                    {[mine && "Jawabanmu", best && (isTkp ? "Nilai tertinggi" : "Kunci")].filter(Boolean).join(", ")}
                  </span>
                )}
              </span>
              {isTkp && <span className="shrink-0 text-xs font-semibold text-muted-foreground">{o.points} poin</span>}
              {best && !isTkp && <Check className="size-4 shrink-0 text-success" aria-hidden />}
              {wrong && <X className="size-4 shrink-0 text-danger" aria-hidden />}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm font-semibold">{selected === undefined ? "Tidak dijawab, 0 poin" : `Kamu mendapat ${points} poin`}</p>
      <div className="mt-2 rounded-[10px] bg-muted p-3 text-sm leading-relaxed">
        <p className="font-bold">Pembahasan</p>
        <p>{q.explanation}</p>
      </div>
    </Card>
  );
}

function Review({ attempt, tryout }: { attempt: Attempt; tryout: Tryout }) {
  const [filter, setFilter] = useState<Filter>("Semua");
  const all = getExamQuestions(tryout.id);
  const visible = all.map((q, i) => ({ q, number: i + 1 })).filter(({ q }) => matches(filter, q, attempt));

  return (
    <>
      <PageTitle title="Pembahasan" text={tryout.name} back={`/result/${attempt.id}`} />
      <div role="group" aria-label="Filter soal" className="no-scrollbar sticky top-(--header-h) z-10 -mx-4 flex gap-2 overflow-x-auto bg-background px-4 py-2 classic:lg:mx-0 classic:lg:px-0">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
            className={cn("min-h-11 shrink-0 rounded-full border bg-card px-4 text-sm font-semibold", filter === f && "border-primary bg-primary-soft text-primary-strong")}>
            {f} <span className="tabular-nums">({all.filter((q) => matches(f, q, attempt)).length})</span>
          </button>
        ))}
      </div>
      {filter === "Salah" && <p className="mt-2 text-xs text-muted-foreground">TKP tidak punya jawaban salah, jadi hanya TWK dan TIU yang tampil di sini.</p>}
      {visible.length === 0 ? (
        <EmptyState icon={ListChecks} title="Tidak ada soal di sini" text="Coba pilih filter lain." />
      ) : (
        <ol className="mt-3 space-y-3">
          {visible.map(({ q, number }) => (
            <li key={q.id}><QuestionReview q={q} number={number} selected={attempt.answers[q.id]} flagged={attempt.flagged.includes(q.id)} /></li>
          ))}
        </ol>
      )}
    </>
  );
}

export function ReviewView({ attemptId }: { attemptId: string }) {
  return (
    <FinishedAttempt attemptId={attemptId}>
      {(attempt, tryout) => <Review attempt={attempt} tryout={tryout} />}
    </FinishedAttempt>
  );
}
