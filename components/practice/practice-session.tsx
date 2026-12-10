"use client";

import { useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Question } from "@/lib/mock/questions";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  questions: Question[];
  onAnswer?: (question: Question) => void;
  onFinish?: (score: number, maxScore: number) => void;
  onExit: () => void;
}

/** Mode latihan: tanpa timer, kunci dan pembahasan muncul setelah menjawab. */
export function PracticeSession({ title, questions, onAnswer, onFinish, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const maxScore = questions.length * 5;

  if (done) {
    return (
      <Card className="p-6 text-center">
        <h1 className="text-lg font-bold">Latihan selesai</h1>
        <p className="mt-3 text-5xl font-extrabold">{score}</p>
        <p className="text-sm text-muted-foreground">dari {maxScore} poin, {title}</p>
        <div className="mt-6 grid gap-2">
          <Button size="lg" onClick={() => { setIndex(0); setSelected(null); setScore(0); setDone(false); }}>Ulangi latihan</Button>
          <Button size="lg" variant="outline" onClick={onExit}>Pilih topik lain</Button>
        </div>
      </Card>
    );
  }

  const q = questions[index];
  const isTkp = q.category === "TKP";
  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    setScore((s) => s + q.options[i].points);
    onAnswer?.(q);
  };
  const next = () => {
    if (index === questions.length - 1) {
      onFinish?.(score, maxScore);
      setDone(true);
    } else {
      setIndex(index + 1);
      setSelected(null);
    }
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="space-y-4">
      <div className="-ml-3 flex items-center">
        <Button variant="ghost" size="icon" aria-label="Keluar dari latihan" onClick={onExit}><ArrowLeft aria-hidden /></Button>
        <h1 className="flex-1 font-bold">{title}</h1>
        <span className="text-sm text-muted-foreground tabular-nums">{index + 1}/{questions.length}</span>
      </div>
      <Progress value={index + (selected === null ? 0 : 1)} max={questions.length} label="Kemajuan latihan" />
      <Badge>{q.subtopic}</Badge>
      <p id="practice-question" className="leading-relaxed">{q.text}</p>
      <div role="group" aria-labelledby="practice-question" className="space-y-2.5">
        {q.options.map((o, i) => {
          const reveal = selected !== null;
          const best = reveal && i === q.answer;
          const mine = selected === i;
          return (
            <button key={`${q.id}-${i}`} type="button" disabled={reveal} onClick={() => choose(i)}
              className={cn(
                "flex min-h-14 w-full items-start gap-3 rounded-card border bg-card p-3 text-left text-sm leading-relaxed",
                mine && isTkp && "border-primary bg-primary-soft",
                mine && !isTkp && !best && "border-danger bg-danger-soft",
                best && "border-success bg-success-soft",
              )}>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border text-sm font-bold">{String.fromCharCode(65 + i)}</span>
              <span className="flex-1 pt-1">{o.text}</span>
              {reveal && isTkp && <span className="pt-1 text-xs font-semibold">{o.points} poin</span>}
              {best && !isTkp && <Check className="mt-1.5 size-5 text-success" role="img" aria-label="Kunci" />}
              {mine && !best && !isTkp && <X className="mt-1.5 size-5 text-danger" role="img" aria-label="Jawabanmu salah" />}
            </button>
          );
        })}
      </div>
      <div role="status">
        {selected !== null && (
          <div className="rounded-card bg-muted p-4 text-sm leading-relaxed">
            <p className="font-bold">
              {isTkp ? `Pilihanmu bernilai ${q.options[selected].points} poin` : selected === q.answer ? "Benar" : "Belum tepat"}
            </p>
            <p className="mt-1">{q.explanation}</p>
          </div>
        )}
      </div>
      {selected !== null && <Button size="lg" className="w-full" onClick={next}>{index === questions.length - 1 ? "Lihat hasil" : "Soal berikutnya"}</Button>}
    </div>
  );
}
