"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Clock, LayoutGrid } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useNow } from "@/lib/hooks/use-now";
import type { Attempt } from "@/lib/mock/attempts";
import { getExamQuestions } from "@/lib/mock/questions";
import type { Tryout } from "@/lib/mock/tryouts";
import { useAppStore } from "@/lib/store/app-store";
import { attemptEnd, useAttemptStore } from "@/lib/store/attempt-store";
import { hasPremium, usePurchaseStore } from "@/lib/store/purchase-store";
import { cn, formatDuration } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E"] as const;
const WARNING_MS = 5 * 60_000;
/** Ujian pendek (mode demo) baru diberi peringatan di seperlima waktu terakhir. */
const WARNING_RATIO = 0.2;

export function ExamRoom({ tryout }: { tryout: Tryout }) {
  const router = useRouter();
  const start = useAttemptStore((s) => s.start);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const attempt = useAttemptStore((s) => s.attempts.find((a) => a.id === attemptId));

  useEffect(() => {
    const loggedIn = useAppStore.getState().user !== null;
    if (tryout.premium && !hasPremium(usePurchaseStore.getState().transactions, loggedIn)) {
      router.replace("/purchase");
      return;
    }
    setAttemptId(start(tryout.id, new URLSearchParams(window.location.search).get("demo") === "1"));
  }, [router, start, tryout]);

  if (!attempt) {
    return (
      <div className="space-y-4 p-4" role="status" aria-label="Menyiapkan soal">
        <Skeleton className="h-12" /><Skeleton className="h-32" /><Skeleton className="h-64" />
      </div>
    );
  }
  return <ExamSession tryout={tryout} attempt={attempt} />;
}

function ExamSession({ tryout, attempt }: { tryout: Tryout; attempt: Attempt }) {
  const router = useRouter();
  const now = useNow();
  const { answer, toggleFlag, goTo, submit } = useAttemptStore.getState();
  const [gridOpen, setGridOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const questions = useMemo(() => getExamQuestions(tryout.id), [tryout.id]);
  const { id, current, submittedAt } = attempt;
  const question = questions[current];
  const selected = attempt.answers[question.id];
  const flagged = attempt.flagged.includes(question.id);
  const isLast = current === questions.length - 1;
  const answeredCount = Object.keys(attempt.answers).length;
  const left = now === null ? null : attemptEnd(attempt) - now;
  const expired = left !== null && left <= 0;

  useEffect(() => {
    if (expired) submit(id);
  }, [expired, id, submit]);

  useEffect(() => {
    if (submittedAt !== null) router.replace(`/result/${id}`);
  }, [submittedAt, id, router]);

  const move = (index: number) => {
    if (index < 0 || index >= questions.length) return;
    goTo(id, index);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (gridOpen || confirmOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const option = LETTERS.findIndex((l) => l === e.key.toUpperCase());
      if (option >= 0) answer(id, question.id, option);
      else if (e.key === "ArrowLeft") move(current - 1);
      else if (e.key === "ArrowRight") move(current + 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Panah atas/bawah berpindah antar opsi, sesuai pola radiogroup.
  const onOptionKey = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + LETTERS.length) % LETTERS.length;
    answer(id, question.id, next);
    optionRefs.current[next]?.focus();
  };

  return (
    <div className="focus-width flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b bg-card px-4">
        <p className="line-clamp-2 min-w-0 flex-1 text-xs leading-tight font-bold min-[420px]:text-sm">{tryout.name}</p>
        <p
          role="timer"
          aria-label="Sisa waktu"
          className={cn(
            "flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1.5 text-sm font-bold text-primary-strong tabular-nums",
            left !== null && left < Math.min(WARNING_MS, attempt.durationMs * WARNING_RATIO) && "bg-danger-soft text-danger",
          )}
        >
          <Clock className="size-4" aria-hidden />
          {left === null ? "--:--:--" : formatDuration(left)}
        </p>
        <Sheet open={gridOpen} onOpenChange={setGridOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="px-3 text-xs"><LayoutGrid aria-hidden />Daftar Soal</Button>
          </SheetTrigger>
          <SheetContent title="Daftar soal" description={`${answeredCount} dari ${questions.length} soal sudah dijawab`}>
            <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <li className="flex items-center gap-1.5"><span className="size-4 rounded border bg-card" />Belum</li>
              <li className="flex items-center gap-1.5"><span className="size-4 rounded bg-primary" />Dijawab</li>
              <li className="flex items-center gap-1.5"><span className="size-4 rounded bg-accent" />Ragu-ragu</li>
              <li className="flex items-center gap-1.5"><span className="size-4 rounded border-3 border-foreground" />Sedang dibuka</li>
            </ul>
            <ol className="grid grid-cols-6 gap-2 min-[420px]:grid-cols-7">
              {questions.map((q, i) => {
                const isFlagged = attempt.flagged.includes(q.id);
                const isAnswered = attempt.answers[q.id] !== undefined;
                return (
                  <li key={q.id}>
                    <button
                      type="button"
                      aria-current={i === current ? "true" : undefined}
                      aria-label={`Soal ${i + 1}, ${isAnswered ? "dijawab" : "belum dijawab"}${isFlagged ? ", ragu-ragu" : ""}`}
                      onClick={() => { move(i); setGridOpen(false); }}
                      className={cn(
                        "h-11 w-full rounded-[10px] border bg-card text-sm font-semibold tabular-nums",
                        isAnswered && "border-primary bg-primary text-primary-foreground",
                        isFlagged && "border-accent bg-accent text-accent-foreground",
                        i === current && "border-3 border-foreground",
                      )}
                    >
                      {i + 1}
                    </button>
                  </li>
                );
              })}
            </ol>
            <Button size="lg" className="mt-5 w-full" onClick={() => { setGridOpen(false); setConfirmOpen(true); }}>Selesai</Button>
          </SheetContent>
        </Sheet>
      </header>

      <main className="flex-1 px-4 pt-5 pb-28">
        <div className="flex items-center justify-between">
          <h1 className="font-bold">
            Soal {current + 1} <span className="font-normal text-muted-foreground">dari {questions.length}</span>
          </h1>
          <Badge>{question.category}</Badge>
        </div>
        <p id="question-text" className="mt-4 text-base leading-relaxed">{question.text}</p>
        <div role="radiogroup" aria-labelledby="question-text" className="mt-5 space-y-2.5">
          {question.options.map((option, i) => {
            const checked = selected === i;
            return (
              <button
                key={`${question.id}-${i}`}
                ref={(el) => { optionRefs.current[i] = el; }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked || (selected === undefined && i === 0) ? 0 : -1}
                onClick={() => answer(id, question.id, i)}
                onKeyDown={(e) => onOptionKey(e, i)}
                className={cn(
                  "flex min-h-14 w-full items-start gap-3 rounded-card border bg-card p-3 text-left text-sm leading-relaxed transition-colors",
                  checked && "border-primary bg-primary-soft",
                )}
              >
                <span className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border text-sm font-bold",
                  checked && "border-primary bg-primary text-primary-foreground",
                )}>
                  {LETTERS[i]}
                </span>
                <span className="pt-1">{option.text}</span>
              </button>
            );
          })}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20">
        <div className="focus-width grid grid-cols-3 gap-2 border-t bg-card p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <Button variant="outline" className="gap-1 px-2 text-xs min-[400px]:text-sm" disabled={current === 0} onClick={() => move(current - 1)}>
            <ChevronLeft aria-hidden />Sebelumnya
          </Button>
          <label className={cn(
            "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-control bg-accent-soft px-2 text-xs font-semibold text-accent-foreground min-[400px]:text-sm has-focus-visible:outline-2 has-focus-visible:outline-primary",
            flagged && "bg-accent",
          )}>
            <input type="checkbox" checked={flagged} onChange={() => toggleFlag(id, question.id)} className="size-4 accent-foreground" />
            Ragu-ragu
          </label>
          {isLast ? (
            <Button className="px-2 text-xs min-[400px]:text-sm" onClick={() => setConfirmOpen(true)}>Selesai</Button>
          ) : (
            <Button className="gap-1 px-2 text-xs min-[400px]:text-sm" onClick={() => move(current + 1)}>
              Selanjutnya<ChevronRight aria-hidden />
            </Button>
          )}
        </div>
      </footer>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent title="Kumpulkan jawaban?" description="Setelah dikumpulkan, jawaban tidak bisa diubah lagi.">
          <dl className="grid grid-cols-3 gap-2 text-center text-sm">
            {[["Dijawab", answeredCount], ["Ragu-ragu", attempt.flagged.length], ["Kosong", questions.length - answeredCount]].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse rounded-card bg-muted p-3">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="text-xl font-extrabold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <DialogClose asChild><Button variant="outline">Periksa lagi</Button></DialogClose>
            <Button onClick={() => submit(id)}>Kumpulkan</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
