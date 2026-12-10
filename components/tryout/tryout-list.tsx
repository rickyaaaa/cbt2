"use client";

import Link from "next/link";
import { ChevronRight, LockKeyhole } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { examConfig } from "@/config/exam";
import { tryoutCategories, tryouts } from "@/lib/mock/tryouts";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { hasPremium, usePurchaseStore } from "@/lib/store/purchase-store";

export function TryoutList() {
  const hydrated = useHydrated();
  const loggedIn = useAppStore((s) => s.user !== null);
  const transactions = usePurchaseStore((s) => s.transactions);
  const premium = hydrated && hasPremium(transactions, loggedIn);

  return (
    <Tabs defaultValue={tryoutCategories[0]}>
      <TabsList aria-label="Kategori tryout">
        {tryoutCategories.map((c) => <TabsTrigger key={c} value={c}>{c}</TabsTrigger>)}
      </TabsList>
      {tryoutCategories.map((c) => (
        <TabsContent key={c} value={c}>
          <ul className="space-y-3 classic:lg:grid classic:lg:grid-cols-2 classic:lg:gap-3 classic:lg:space-y-0">
            {tryouts.filter((t) => t.category === c).map((t) => {
              const locked = t.premium && !premium;
              return (
                <li key={t.id}>
                  <Link href={locked ? "/purchase" : `/tryout/${t.id}`} className="block rounded-card">
                    <Card className="flex items-center gap-3 p-4">
                      <div className="min-w-0 flex-1">
                        <Badge tone={t.premium ? "warning" : "success"}>{t.premium ? "Premium" : "Gratis"}</Badge>
                        <h2 className="mt-2 font-bold">{t.name}</h2>
                        <p className="text-sm text-muted-foreground">{t.note}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {examConfig.totalQuestions} soal, {examConfig.durationMinutes} menit
                        </p>
                      </div>
                      {locked ? (
                        <LockKeyhole className="size-5 shrink-0 text-muted-foreground" role="img" aria-label="Terkunci, butuh paket" />
                      ) : (
                        <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
                      )}
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
