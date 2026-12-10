"use client";

import Link from "next/link";
import { ChevronRight, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore, useHydrated } from "@/lib/store/app-store";

export function GuestNotice() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  if (!hydrated) return <Skeleton className="h-[74px]" />;
  if (user) {
    return (
      <div>
        <h1 className="text-xl font-extrabold">Halo, {user.name.split(" ")[0]}</h1>
        <p className="text-sm text-muted-foreground">Target {user.target}, {user.agency}</p>
      </div>
    );
  }
  return (
    <Card className="flex items-center gap-3 p-3">
      <h1 className="sr-only">Beranda</h1>
      <UserRound className="size-5 shrink-0 text-primary" aria-hidden />
      <p className="flex-1 text-sm leading-snug">Kamu masih mode tamu, login untuk akses fitur lengkap</p>
      <Button asChild className="px-3 text-xs"><Link href="/welcome">Login Sekarang</Link></Button>
    </Card>
  );
}

const sections = [
  { title: "Lanjutkan belajar", href: "/materi", items: [{ name: "Pancasila dan UUD 1945", meta: "Materi TWK, 3 dari 5 bagian selesai", href: "/materi" }] },
  { title: "Tryout terbaru", href: "/tryout", items: [
    { name: "Tryout SKD 2026 #1", meta: "110 soal, 100 menit, gratis", href: "/tryout/skd-2026-1" },
    { name: "Tryout SKD 2026 #2", meta: "110 soal, 100 menit, premium", href: "/tryout/skd-2026-2" },
  ] },
  { title: "Live class hari ini", href: "/live-class", items: [
    { name: "Strategi deret angka TIU", meta: "19.00 WIB bersama Kak Bagas", href: "/live-class" },
    { name: "Membaca pola jawaban TKP", meta: "20.00 WIB bersama Kak Laras", href: "/live-class" },
  ] },
];

export function MemberSections() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  if (!hydrated || !user) return null;
  return (
    <>
      {sections.map((s) => (
        <section key={s.title}>
          <div className="flex items-center justify-between">
            <h2 className="font-bold">{s.title}</h2>
            <Link href={s.href} className="flex min-h-11 items-center text-sm font-semibold text-primary">Lihat semua</Link>
          </div>
          <Card className="divide-y">
            {s.items.map((i) => (
              <Link key={i.name} href={i.href} className="flex min-h-16 items-center gap-3 px-4 py-3 -outline-offset-2">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{i.name}</span>
                  <span className="block text-xs text-muted-foreground">{i.meta}</span>
                </span>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            ))}
          </Card>
        </section>
      ))}
    </>
  );
}
