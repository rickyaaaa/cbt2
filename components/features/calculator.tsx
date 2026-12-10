"use client";

import { useState } from "react";
import { CircleCheck, CircleX } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CATEGORIES, examConfig, type Category } from "@/config/exam";

const initial: Record<Category, number> = { TWK: 75, TIU: 90, TKP: 170 };

export function PassingGradeCalculator() {
  const [scores, setScores] = useState(initial);
  const passed = CATEGORIES.every((c) => scores[c] >= examConfig.categories[c].passing);

  return (
    <Card className="space-y-6 p-5">
      {CATEGORIES.map((c) => {
        const { label, max, passing } = examConfig.categories[c];
        const gap = passing - scores[c];
        return (
          <div key={c}>
            <label htmlFor={`score-${c}`} className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold">{c}, {label}</span>
              <span className="text-xl font-extrabold tabular-nums">{scores[c]}</span>
            </label>
            <input id={`score-${c}`} type="range" min={0} max={max} step={c === "TKP" ? 1 : examConfig.correctPoint} value={scores[c]}
              onChange={(e) => setScores({ ...scores, [c]: Number(e.target.value) })} className="h-11 w-full accent-primary" />
            <p className="text-xs text-muted-foreground">Minimal {passing} dari {max}. {gap > 0 ? `Kurang ${gap} poin.` : "Sudah aman."}</p>
          </div>
        );
      })}
      <div role="status" className="flex items-center gap-3 border-t pt-5">
        {passed ? <CircleCheck className="size-8 text-success" aria-hidden /> : <CircleX className="size-8 text-danger" aria-hidden />}
        <p>
          <span className="block text-lg font-extrabold">Total {scores.TWK + scores.TIU + scores.TKP} dari {examConfig.maxScore}</span>
          <span className="text-sm">{passed ? "Memenuhi semua passing grade" : "Belum memenuhi semua passing grade"}</span>
        </p>
      </div>
    </Card>
  );
}
