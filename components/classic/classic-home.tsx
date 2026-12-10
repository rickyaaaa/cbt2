"use client";

import Link from "next/link";
import {
  ArrowRight, BookOpen, Brain, Calculator, ChevronRight, Clock, FileText, Flag, HeartHandshake, Layers,
  LayoutGrid, LockKeyhole, LogIn, MessagesSquare, MonitorPlay, Play, Presentation, SquareStack, Trophy, type LucideIcon,
} from "lucide-react";
import { DuoIcon } from "@/components/classic/duo-icon";
import { mainFeatures, moreFeatures } from "@/components/classic/features";
import { HeroBanners } from "@/components/classic/hero-banners";
import { PromoCard } from "@/components/classic/promo";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import { liveClasses, modules } from "@/lib/mock/learning";
import { tryouts } from "@/lib/mock/tryouts";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { hasPremium, usePurchaseStore } from "@/lib/store/purchase-store";
import { cn } from "@/lib/utils";

function AccountNotice() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  if (!hydrated) return <Skeleton className="h-[88px] lg:hidden" />;
  if (user) {
    return (
      <div>
        <h1 className="text-lg leading-7 font-bold">Halo, {user.name.split(" ")[0]}</h1>
        <p className="text-xs text-muted-foreground">Target {user.target}, {user.agency}</p>
      </div>
    );
  }
  return (
    <div className="rounded-card bg-card p-2 text-center lg:hidden">
      <h1 className="sr-only">Beranda</h1>
      <p className="text-xs leading-4 text-muted-foreground">Kamu masih mode <strong className="text-primary-strong">tamu</strong>, login untuk akses fitur lengkap.</p>
      <Link href="/welcome" className="relative mt-2 flex h-8 items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-medium text-primary-foreground after:absolute after:inset-x-0 after:-inset-y-1.5">
        <LogIn className="size-5" aria-hidden />Login Sekarang
      </Link>
    </div>
  );
}

const tile = "flex min-h-[94px] w-full flex-col items-center gap-2 rounded-card text-center text-xs leading-4 font-medium text-[#374151]";

function FeatureTiles() {
  return (
    <section aria-label="Fitur" className="lg:hidden">
      <ul className="grid grid-cols-4 gap-y-3 sm:grid-cols-8">
        {mainFeatures.map((f) => <li key={f.label}><Link href={f.href} className={tile}><DuoIcon icon={f.icon} className="size-14" />{f.label}</Link></li>)}
        <li>
          <Sheet>
            <SheetTrigger className={tile}>
              <span className="grid size-14 place-items-center rounded-full bg-[#6a9ec6]/20"><LayoutGrid className="size-8 fill-primary stroke-primary" strokeWidth={1.5} aria-hidden /></span>
              Lainnya
            </SheetTrigger>
            <SheetContent title="Fitur lainnya">
              <ul className="grid grid-cols-3 gap-3 pt-2">
                {moreFeatures.map((f) => (
                  <li key={f.label}><SheetClose asChild><Link href={f.href} className={tile}><DuoIcon icon={f.icon} className="size-14" />{f.label}</Link></SheetClose></li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </section>
  );
}

function SectionCard({ title, text, href, icon, children }: { title: string; text: string; href?: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <section className="rounded-card border bg-card p-4">
      <div className="flex items-center gap-2">
        <span className="grid size-10 shrink-0 place-items-center rounded-[8px] bg-primary-soft"><DuoIcon icon={icon} className="size-7" /></span>
        <h2 className="flex-1 text-lg leading-7 font-bold">{title}</h2>
        {href && <Link href={href} aria-label={`Lihat semua ${title}`} className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary-strong">Lihat Semua<ArrowRight className="size-5" aria-hidden /></Link>}
      </div>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">{text}</p>
      {children}
    </section>
  );
}

const list = "grid gap-4 lg:grid-cols-2";

function PracticeRow({ href, title, questions, minutes, chip, locked }: { href: string; title: string; questions: number; minutes?: number; chip: string; locked?: boolean }) {
  return (
    <li>
      <Link href={href} className="flex min-h-[106px] items-center gap-3 rounded-card border bg-card p-4">
        <span className="grid size-6 shrink-0 place-items-center rounded-full border border-dashed border-[#9ca3af] text-muted-foreground lg:size-10">
          {locked ? <LockKeyhole className="size-3 lg:size-5" aria-hidden /> : <Play className="size-3 lg:size-5" aria-hidden />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">{title}</span>
          <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-muted-foreground">
            <span className="flex items-center gap-1"><FileText className="size-3.5 text-[#9333ea]" aria-hidden />{questions} soal</span>
            <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden />{minutes ? `${minutes} menit` : "tanpa batas"}</span>
          </span>
          <span className="mt-1.5 inline-block rounded-[4px] bg-primary/20 px-2 py-0.5 text-[11px] font-semibold text-primary-deep">{chip}</span>
        </span>
        <span className={cn("inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-bold", locked ? "bg-muted text-[#6b7280]" : "bg-primary text-primary-foreground")}>
          {locked && <LockKeyhole className="size-3.5" aria-hidden />}{locked ? "Terkunci" : "Mulai"}
        </span>
      </Link>
    </li>
  );
}

const topics: { title: string; category: Category }[] = [
  { title: "Pancasila", category: "TWK" },
  { title: "Deret Angka", category: "TIU" },
  { title: "Pelayanan Publik", category: "TKP" },
];
const moduleIcons: Record<Category, LucideIcon> = { TWK: Flag, TIU: Brain, TKP: HeartHandshake };
const tools: { title: string; text: string; cta: string; href: string; icon: LucideIcon }[] = [
  { title: "Kalkulator Passing Grade", text: "Geser nilai tiap kategori dan lihat apakah targetmu sudah aman.", cta: "Hitung", href: "/kalkulator", icon: Calculator },
  { title: "Ranking", text: "Bandingkan skor tryout terakhirmu dengan peserta lain.", cta: "Lihat posisi", href: "/ranking/skd-2026-1", icon: Trophy },
  { title: "Grup Belajar", text: "Cari teman belajar yang targetnya sama denganmu.", cta: "Cari grup", href: "/grup", icon: MessagesSquare },
];

export function ClassicHome() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  const transactions = usePurchaseStore((s) => s.transactions);
  const loggedIn = hydrated && user !== null;
  const premium = hydrated && hasPremium(transactions, loggedIn);

  return (
    <div className="space-y-4 pt-2 lg:pt-0">
      <div className="space-y-6 lg:space-y-4"><AccountNotice /><HeroBanners /></div>
      <FeatureTiles />
      <PromoCard />
      {loggedIn && (
        <SectionCard title="Lanjutkan belajar" text="Dari materi terakhirmu" icon={Layers}>
          <Link href="/materi" className="flex min-h-[78px] items-center gap-4 rounded-card border p-4">
            <DuoIcon icon={BookOpen} className="size-10" />
            <span className="flex-1 text-sm font-medium">Pancasila dan UUD 1945<span className="mt-1 block text-xs font-normal text-muted-foreground">3 dari 5 bagian selesai</span></span>
            <ChevronRight className="size-5" aria-hidden />
          </Link>
        </SectionCard>
      )}
      <SectionCard title="Latsol" text="Sepuluh soal per sesi, langsung dibahas" href="/latsol" icon={Presentation}>
        <ul className={list}>{topics.map((t) => <PracticeRow key={t.title} href="/latsol" title={`Latsol ${t.title}`} questions={10} chip={t.category} />)}</ul>
      </SectionCard>
      <SectionCard title="Materi" text="Video singkat dan rangkuman" href="/materi" icon={BookOpen}>
        <ul className="grid gap-3 lg:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link href="/materi" className="flex min-h-[78px] items-center gap-4 rounded-card border p-4">
                <DuoIcon icon={moduleIcons[c]} className="size-11" />
                <span className="flex-1 text-sm font-medium text-[#374151]">Materi {c}<span className="mt-1 block text-xs font-normal text-muted-foreground">{modules.filter((m) => m.category === c).length} topik</span></span>
                <ChevronRight className="size-5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
      <SectionCard title="Tryout" text="Simulasi CAT dengan waktu sungguhan" href="/tryout" icon={SquareStack}>
        <ul className={list}>
          {tryouts.slice(0, 3).map((t) => {
            const locked = t.premium && !premium;
            return <PracticeRow key={t.id} href={locked ? "/purchase" : `/tryout/${t.id}`} title={t.name} questions={examConfig.totalQuestions} minutes={examConfig.durationMinutes} chip={t.premium ? "Premium" : "Gratis"} locked={locked} />;
          })}
        </ul>
      </SectionCard>
      <SectionCard title="Live Class" text="Dua sesi malam ini" href="/live-class" icon={MonitorPlay}>
        <ul className={list}>
          {liveClasses.map((c) => (
            <li key={c.id}>
              <Link href="/live-class" className="flex items-start gap-3 rounded-card border p-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary-soft text-lg font-bold text-primary-deep" aria-hidden>{c.mentor.replace("Kak ", "").charAt(0)}</span>
                <span className="text-sm">
                  <span className="block text-xs font-bold text-primary-strong">{c.category}</span>
                  <span className="block font-semibold">{c.title}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{c.startHour}.00 WIB, {c.mentor}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
      <section className="rounded-card border bg-card p-4">
        <h2 className="mb-4 text-lg leading-7 font-bold">Alat bantu</h2>
        <ul className="no-scrollbar flex gap-3 overflow-x-auto rounded-card">
          {tools.map((t) => (
            <li key={t.title} className="w-60 shrink-0 lg:w-auto lg:flex-1">
              <Link href={t.href} className="flex h-full flex-col rounded-card border p-4">
                <DuoIcon icon={t.icon} className="size-11" />
                <span className="mt-3 text-sm font-bold">{t.title}</span>
                <span className="mt-1 mb-3 text-xs leading-5 text-muted-foreground">{t.text}</span>
                <span className="mt-auto flex h-8 items-center justify-between rounded-control bg-primary-tint px-3 text-xs font-bold text-primary-deep">{t.cta}<ArrowRight className="size-4" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
