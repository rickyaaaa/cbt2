"use client";

import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { examConfig } from "@/config/exam";
import type { Tryout } from "@/lib/mock/tryouts";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { useAttemptStore } from "@/lib/store/attempt-store";
import { hasPremium, usePurchaseStore } from "@/lib/store/purchase-store";

export function StartButton({ tryout }: { tryout: Tryout }) {
  const hydrated = useHydrated();
  const loggedIn = useAppStore((s) => s.user !== null);
  const transactions = usePurchaseStore((s) => s.transactions);
  const open = useAttemptStore((s) => s.attempts.some((a) => a.tryoutId === tryout.id && a.submittedAt === null));

  if (!hydrated) return <Skeleton className="h-12" />;

  if (tryout.premium && !hasPremium(transactions, loggedIn)) {
    return (
      <Button asChild size="lg" variant="accent" className="w-full">
        <Link href="/purchase"><LockKeyhole aria-hidden />Buka dengan paket</Link>
      </Button>
    );
  }
  return (
    <div className="space-y-3">
      <Button asChild size="lg" className="w-full">
        <Link href={`/exam/${tryout.id}`}>{loggedIn && open ? "Lanjutkan Tryout" : "Mulai Tryout"}</Link>
      </Button>
      {!open && (
        <Button asChild variant="outline" className="w-full">
          <Link href={`/exam/${tryout.id}?demo=1`}>Mode demo, {examConfig.demoDurationMinutes} menit</Link>
        </Button>
      )}
    </div>
  );
}
