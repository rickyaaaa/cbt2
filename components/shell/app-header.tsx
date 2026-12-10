"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { BrandLogo } from "./brand-logo";

export function AppHeader() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-card px-4">
      <Link href="/" aria-label="Ke beranda" className="flex min-h-11 items-center rounded-control">
        <BrandLogo />
      </Link>
      {!hydrated ? (
        <Skeleton className="h-9 w-32" />
      ) : user ? (
        <Link href="/account" className="flex min-h-11 min-w-0 items-center gap-2 rounded-control">
          <span className="truncate text-sm font-semibold">{user.name.split(" ")[0]}</span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary-strong">
            {user.name.charAt(0)}
          </span>
        </Link>
      ) : (
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs whitespace-nowrap text-muted-foreground">
            <UserRound className="hidden size-4 min-[400px]:block" aria-hidden />
            Guest User
          </span>
          <Button asChild className="px-3 text-xs">
            <Link href="/welcome">Login Sekarang</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
