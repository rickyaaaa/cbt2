"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore, useHydrated } from "@/lib/store/app-store";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  const blocked = hydrated && !user;
  const wasLoggedIn = useRef(false);

  useEffect(() => {
    if (user) wasLoggedIn.current = true;
    if (!blocked) return;
    // Baru saja keluar: kembali ke beranda. Tamu: minta login, lalu kembali ke halaman ini.
    router.replace(wasLoggedIn.current ? "/" : `/welcome?next=${encodeURIComponent(pathname + window.location.search)}`);
  }, [blocked, pathname, router, user]);

  if (!hydrated || blocked) {
    return (
      <div className="space-y-3" role="status" aria-label="Memuat">
        <Skeleton className="h-24" /><Skeleton className="h-16" /><Skeleton className="h-16" />
      </div>
    );
  }
  return <>{children}</>;
}
