"use client";

import { Check, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { modules } from "@/lib/mock/learning";
import { useHydrated } from "@/lib/store/app-store";
import { usePracticeStore } from "@/lib/store/practice-store";

export function ModuleList() {
  const hydrated = useHydrated();
  const read = usePracticeStore((s) => s.readModules);
  const toggle = usePracticeStore((s) => s.toggleModule);

  return (
    <ul className="space-y-3">
      {modules.map((m) => {
        const done = hydrated && read.includes(m.id);
        return (
          <li key={m.id}>
            <Sheet>
              <SheetTrigger className="block w-full rounded-card text-left">
                <Card className="flex items-center gap-3 p-3">
                  <span className="grid h-16 w-24 shrink-0 place-items-center rounded-[10px] bg-linear-to-br from-primary to-primary-strong text-primary-foreground"><Play className="size-6" aria-hidden /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-snug font-bold">{m.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{m.category}, {m.minutes} menit</span>
                  </span>
                  {done && <Badge tone="success"><Check className="size-3" aria-hidden />Selesai</Badge>}
                </Card>
              </SheetTrigger>
              <SheetContent title={m.title} description={`${m.category}, video ${m.minutes} menit`}>
                <div className="mt-2 grid aspect-video place-items-center rounded-card bg-linear-to-br from-foreground to-primary-strong text-center text-white">
                  <p className="text-sm"><Play className="mx-auto mb-2 size-10" aria-hidden />Tempat video materi</p>
                </div>
                <h3 className="mt-5 font-bold">Rangkuman</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-primary">{m.summary.map((s) => <li key={s}>{s}</li>)}</ul>
                <Button size="lg" variant={done ? "outline" : "default"} className="mt-5 w-full" onClick={() => toggle(m.id)}>{done ? "Tandai belum selesai" : "Tandai selesai"}</Button>
              </SheetContent>
            </Sheet>
          </li>
        );
      })}
    </ul>
  );
}
