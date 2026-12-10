"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNow } from "@/lib/hooks/use-now";
import { liveClasses, upcomingClasses } from "@/lib/mock/learning";
import { useHydrated } from "@/lib/store/app-store";
import { usePracticeStore } from "@/lib/store/practice-store";

const hourInJakarta = (now: number) =>
  Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Jakarta" }).format(now));

export function LiveSchedule() {
  const now = useNow();
  const hydrated = useHydrated();
  const join = usePracticeStore((s) => s.joinClass);
  const joined = usePracticeStore((s) => s.joinedClasses);
  const [message, setMessage] = useState("");
  const hour = now === null ? null : hourInJakarta(now);

  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 font-bold">Malam ini</h2>
        <ul className="space-y-3">
          {liveClasses.map((c) => {
            const live = hour === c.startHour;
            const over = hour !== null && hour > c.startHour;
            const isJoined = hydrated && joined.some((j) => j.id === c.id);
            return (
              <li key={c.id}>
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold tabular-nums">{c.startHour}.00 - {c.startHour + 1}.00 WIB</p>
                    {live ? (
                      <Badge tone="danger"><span className="size-2 animate-pulse rounded-full bg-danger" />LIVE</Badge>
                    ) : (
                      <Badge tone="muted">{over ? "Selesai" : "Akan datang"}</Badge>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg leading-snug font-bold">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.mentor}, {c.category}</p>
                  <Button className="mt-4 w-full" variant={isJoined || over ? "soft" : "default"}
                    onClick={() => { join(c.id, c.title); setMessage(`Kamu terdaftar di "${c.title}". Di versi final, ruang kelas terbuka di sini.`); }}>
                    {over ? "Tonton rekaman" : isJoined ? "Sudah bergabung" : "Gabung"}
                  </Button>
                </Card>
              </li>
            );
          })}
        </ul>
        <p role="status" className="mt-3 min-h-5 text-sm text-success">{message}</p>
      </section>
      <section>
        <h2 className="mb-2 font-bold">Jadwal berikutnya</h2>
        <Card className="divide-y">
          {upcomingClasses.map((c) => (
            <div key={c.title} className="flex items-center gap-4 p-4">
              <p className="w-14 shrink-0 text-sm"><span className="block font-bold">{c.day}</span><span className="text-muted-foreground tabular-nums">{c.time}</span></p>
              <p className="text-sm"><span className="block font-semibold">{c.title}</span><span className="text-muted-foreground">{c.mentor}</span></p>
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}
