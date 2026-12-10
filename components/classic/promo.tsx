"use client";

import Link from "next/link";
import { CircleCheck, Flame, GraduationCap, Star, Tag, Timer, Zap } from "lucide-react";
import { useNow } from "@/lib/hooks/use-now";
import { discountPercent, packages, type StudyPackage } from "@/lib/mock/packages";
import { cn, formatDuration, formatRupiah } from "@/lib/utils";

const pill = "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] leading-[17px] font-bold text-white shadow-sm [&_svg]:size-3.5";

function BuyLink({ pkg }: { pkg: StudyPackage }) {
  // Tinggi visual 32px; area sentuhnya diperluas menjadi 44px.
  return (
    <Link href={`/checkout/${pkg.id}`} aria-label={`Beli ${pkg.name}`}
      className="relative grid h-8 w-full place-items-center rounded-control bg-primary text-xs font-bold text-primary-foreground after:absolute after:inset-x-0 after:-inset-y-1.5 hover:bg-primary-strong">
      Beli Sekarang
    </Link>
  );
}

function Price({ pkg }: { pkg: StudyPackage }) {
  return (
    <p className="mt-2 flex items-center gap-2">
      <s className="text-xs text-[#6b7280]">{formatRupiah(pkg.originalPrice)}</s>
      <span className="text-sm font-bold text-primary">{formatRupiah(pkg.price)}</span>
    </p>
  );
}

const DiscountPill = ({ pkg }: { pkg: StudyPackage }) => <span className={cn(pill, "bg-primary")}><Tag aria-hidden />Diskon {discountPercent(pkg)}%</span>;

export function PromoCard() {
  const now = useNow();
  const left = now === null ? null : new Date(now).setHours(24, 0, 0, 0) - now;
  const featured = packages.filter((p) => p.badges.includes("Terfavorit"));

  return (
    <section aria-labelledby="promo-title" className="rounded-card border border-primary bg-primary-tint p-4 pb-8">
      <div className="lg:flex lg:items-center lg:gap-2">
        <h2 id="promo-title" className="text-lg leading-7 font-bold text-balance">Promo akhir tahun, berlaku sampai tengah malam</h2>
        <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground lg:mt-0">
          Berakhir dalam
          <span className="inline-flex h-6 items-center gap-1 rounded-[8px] bg-primary px-2 font-bold text-white tabular-nums"><Timer className="size-4" aria-hidden />{left === null ? "--:--:--" : formatDuration(left)}</span>
        </p>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto rounded-b-card pt-4">
        <div className="relative flex h-[140px] w-48 shrink-0 flex-col items-center justify-center overflow-hidden rounded-card border border-dashed border-primary bg-card">
          <span className="absolute -top-8 -right-6 size-24 rounded-full bg-accent-soft" aria-hidden />
          <span className="absolute -bottom-8 -left-8 size-24 rounded-full bg-primary-soft" aria-hidden />
          <Zap className="absolute top-3 right-3 size-5 text-accent" aria-hidden />
          <span className="relative rounded-[8px] bg-primary px-4 py-1 text-xs font-bold text-white">PROMO</span>
          <span className="relative mt-2 text-[11px] font-bold text-muted-foreground">Diskon hingga</span>
          <span className="relative text-5xl leading-none font-extrabold text-primary-deep">60<span className="text-4xl">%</span></span>
        </div>
        {featured.map((p) => (
          <div key={p.id} className="relative flex h-[140px] w-[322px] shrink-0 flex-col rounded-card border bg-card p-4 pt-6 lg:w-96">
            <span className="absolute -top-2 right-2 flex gap-1.5">
              <span className={cn(pill, "bg-accent")}><Star aria-hidden />Terfavorit</span><DiscountPill pkg={p} />
            </span>
            <h3 className="text-sm font-bold">{p.name}</h3>
            <Price pkg={p} />
            <div className="mt-auto"><BuyLink pkg={p} /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function tagsOf(p: StudyPackage) {
  const names = ["Tryout", "Latsol", "Materi"];
  if (p.features.some((f) => f.startsWith("Live class"))) names.push("Live Class");
  return names.map((n) => `${n} ${p.durationDays} Hari`);
}

export function ProgramCard() {
  return (
    <section aria-labelledby="program-title" className="relative rounded-card border bg-card p-4">
      <span className="absolute -top-2 right-2 inline-flex items-center gap-1 rounded-full bg-danger px-2.5 py-1 text-[11px] leading-[17px] font-bold text-white"><Flame className="size-3.5" aria-hidden />HOT</span>
      <div className="flex gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-card bg-primary-soft text-primary-deep"><GraduationCap className="size-8" aria-hidden /></span>
        <div>
          <h2 id="program-title" className="text-sm leading-5 font-bold">Program Intensif SKD CPNS 2026/2027</h2>
          <p className="text-xs leading-4 text-[#6b7280]">Tryout berkala, live class malam, dan mentor yang membantumu membaca hasil.</p>
        </div>
      </div>
      <ul className="no-scrollbar flex gap-4 overflow-x-auto rounded-b-card pt-5">
        {[...packages].sort((a, b) => a.durationDays - b.durationDays).map((p) => (
          <li key={p.id} className="relative flex w-72 shrink-0 flex-col rounded-card border border-[#d1d5db] bg-card p-4 pt-6">
            <span className="absolute -top-2 right-2"><DiscountPill pkg={p} /></span>
            <h3 className="text-sm font-bold">{p.name}</h3>
            <Price pkg={p} />
            <ul className="mt-2 flex flex-wrap gap-2">
              {tagsOf(p).map((t) => <li key={t} className="rounded-full bg-primary-tint px-2 text-[11px] leading-5 font-semibold text-primary-strong">{t}</li>)}
            </ul>
            <ul className="mt-4 mb-4 space-y-1.5 text-xs leading-4 text-muted-foreground">
              {p.features.map((f) => <li key={f} className="flex gap-2.5"><CircleCheck className="size-3.5 shrink-0 text-success" aria-hidden />{f}</li>)}
            </ul>
            <div className="mt-auto"><BuyLink pkg={p} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
