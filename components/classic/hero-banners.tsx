"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Ilustrasi orisinal: grafik skor yang menanjak melewati garis target. */
function ScoreArt() {
  return (
    <svg viewBox="0 0 320 110" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
      {[34, 48, 60, 78, 96].map((h, i) => (
        <rect key={h} x={40 + i * 50} y={110 - h} width="34" height={h + 8} rx="6" fill={i === 4 ? "#f9c846" : "#6a9ec6"} opacity={i === 4 ? 1 : 0.35 + i * 0.15} />
      ))}
      <path d="M28 50h264" stroke="#fff" strokeWidth="2" strokeDasharray="5 6" opacity="0.7" />
      <circle cx="257" cy="30" r="11" fill="#2c5378" /><path d="m252 30 4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ilustrasi orisinal: lembar jawaban bulat-bulat dan stopwatch. */
function SheetArt() {
  return (
    <svg viewBox="0 0 320 110" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <rect x="62" y="10" width="130" height="120" rx="10" fill="#fff" />
      {[30, 50, 70, 90].map((y, r) => (
        <g key={y}>
          <rect x="76" y={y - 3} width="14" height="6" rx="3" fill="#9fbfd9" />
          {[0, 1, 2, 3, 4].map((c) => <circle key={c} cx={106 + c * 17} cy={y} r="6" fill={c === [2, 0, 3, 1][r] ? "#356692" : "#dfe9f2"} />)}
        </g>
      ))}
      <circle cx="226" cy="66" r="36" fill="#f9c846" /><circle cx="226" cy="66" r="27" fill="#fff" />
      <rect x="220" y="20" width="12" height="11" rx="3" fill="#f9c846" />
      <path d="M226 66V48M226 66l12 8" stroke="#2c5378" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Ilustrasi orisinal: papan kelas dengan tiga balon tanya jawab. */
function ClassArt() {
  return (
    <svg viewBox="0 0 320 110" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <rect x="84" y="14" width="152" height="84" rx="10" fill="#fff" /><rect x="84" y="14" width="152" height="18" rx="9" fill="#6a9ec6" />
      <path d="M104 52h62M104 66h46M104 80h54" stroke="#9fbfd9" strokeWidth="6" strokeLinecap="round" />
      <path d="m186 50 26 15-26 15z" fill="#356692" />
      <rect x="30" y="38" width="44" height="28" rx="12" fill="#f9c846" /><path d="M58 64l12 10-2-14z" fill="#f9c846" />
      <rect x="248" y="54" width="44" height="28" rx="12" fill="#6a9ec6" /><path d="M262 80l-12 10 3-14z" fill="#6a9ec6" />
    </svg>
  );
}

const banners = [
  { id: "ukur", href: "/tryout", lead: "Tahu posisimu", highlight: "sebelum ujian", text: "Tryout SKD gratis dengan skor per kategori.", art: SheetArt },
  { id: "naik", href: "/purchase", lead: "Naikkan skor", highlight: "sedikit demi sedikit", text: "Paket belajar sampai hari ujianmu tiba.", art: ScoreArt },
  { id: "kelas", href: "/live-class", lead: "Soal sulit?", highlight: "Tanya mentornya", text: "Live class setiap malam mulai 19.00 WIB.", art: ClassArt },
] as const;

function BannerArtwork({ banner: b, small }: { banner: (typeof banners)[number]; small?: boolean }) {
  const Art = b.art;
  return (
    <span className="relative flex aspect-video w-full flex-col items-center overflow-hidden bg-linear-to-br from-[#1e3f5f] via-primary-deep to-primary text-center text-white">
      <span className="absolute -top-[30%] -left-[12%] aspect-square w-[42%] rounded-full bg-white/5" aria-hidden />
      <span className="absolute -right-[10%] -bottom-[40%] aspect-square w-[52%] rounded-full bg-white/7" aria-hidden />
      <span className={cn("relative font-extrabold", small ? "pt-3 text-[13px] leading-tight" : "px-4 pt-5 text-[22px] leading-tight sm:pt-8 sm:text-4xl")}>
        {b.lead} <span className="text-[#f9c846]">{b.highlight}</span>
      </span>
      {!small && <span className="relative mt-1.5 px-4 text-xs text-white/90 sm:mt-3 sm:text-base">{b.text}</span>}
      <span className={cn("relative min-h-0 w-full flex-1", small ? "pt-2" : "pt-3 sm:pt-6")}><Art /></span>
    </span>
  );
}

export function HeroBanners() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const goTo = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  return (
    <section aria-label="Promo" className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_232px]">
      <div className="relative min-w-0">
        <div ref={track} onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[8px]">
          {banners.map((b) => <Link key={b.id} href={b.href} className="w-full shrink-0 snap-start -outline-offset-4"><BannerArtwork banner={b} /></Link>)}
        </div>
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 px-2 before:absolute before:inset-x-0 before:inset-y-3 before:rounded-full before:bg-primary-deep/80 lg:hidden">
          {banners.map((b, i) => (
            <button key={b.id} type="button" onClick={() => goTo(i)} aria-label={`Tampilkan promo ${i + 1}`} aria-current={active === i} className="relative grid h-11 w-6 place-items-center">
              <span className={cn("size-2.5 rounded-full", active === i ? "bg-[#f9c846]" : "bg-white")} />
            </button>
          ))}
        </div>
      </div>
      <div className="hidden flex-col justify-between gap-3 lg:flex">
        {banners.map((b, i) => (
          <button key={b.id} type="button" onClick={() => goTo(i)} aria-label={`Tampilkan promo ${i + 1}`} aria-current={active === i}
            className={cn("overflow-hidden rounded-[8px] ring-1 ring-border transition-shadow", active === i ? "ring-3 ring-primary" : "brightness-75")}>
            <BannerArtwork banner={b} small />
          </button>
        ))}
      </div>
    </section>
  );
}
