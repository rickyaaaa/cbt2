"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { PracticeSession } from "@/components/practice/practice-session";
import { PageTitle } from "@/components/shell/page-title";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import { questions, type Question } from "@/lib/mock/questions";
import { shuffle } from "@/lib/random";
import { usePracticeStore } from "@/lib/store/practice-store";

const SESSION_SIZE = 10;

export const subtopicsOf = (c: Category) => [...new Set(questions.filter((q) => q.category === c).map((q) => q.subtopic))];

/** Soal subtopik lebih dulu; kekurangannya diisi dari kategori yang sama. */
function pickSession(category: Category, subtopic: string): Question[] {
  const pool = shuffle(questions.filter((q) => q.category === category), String(Date.now()));
  return [...pool.filter((q) => q.subtopic === subtopic), ...pool.filter((q) => q.subtopic !== subtopic)].slice(0, SESSION_SIZE);
}

export function LatsolView() {
  const [session, setSession] = useState<{ category: Category; subtopic: string; questions: Question[] } | null>(null);
  const addResult = usePracticeStore((s) => s.addResult);

  if (session) {
    return (
      <PracticeSession
        title={`${session.category}, ${session.subtopic}`}
        questions={session.questions}
        onFinish={(score, maxScore) => addResult({ category: session.category, subtopic: session.subtopic, score, maxScore })}
        onExit={() => setSession(null)}
      />
    );
  }

  return (
    <>
      <PageTitle title="Latsol" text={`${SESSION_SIZE} soal per sesi tanpa batas waktu, langsung dibahas.`} back="/" />
      <Tabs defaultValue="TWK">
        <TabsList aria-label="Kategori soal">{CATEGORIES.map((c) => <TabsTrigger key={c} value={c}>{c}</TabsTrigger>)}</TabsList>
        {CATEGORIES.map((c) => (
          <TabsContent key={c} value={c}>
            <p className="mb-3 text-sm text-muted-foreground">{examConfig.categories[c].label}</p>
            <Card className="divide-y overflow-hidden">
              {subtopicsOf(c).map((s) => (
                <button key={s} type="button" onClick={() => { setSession({ category: c, subtopic: s, questions: pickSession(c, s) }); window.scrollTo({ top: 0 }); }}
                  className="flex min-h-14 w-full items-center px-4 text-left font-semibold -outline-offset-2">
                  <span className="flex-1">{s}</span><ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                </button>
              ))}
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
