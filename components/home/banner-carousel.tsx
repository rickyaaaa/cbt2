"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heroBanners, miniBanners, type Banner } from "@/lib/mock/home";
import { cn } from "@/lib/utils";

const tones: Record<Banner["tone"], string> = {
  primary: "bg-linear-to-br from-primary to-primary-strong text-primary-foreground",
  accent: "bg-linear-to-br from-accent to-accent-soft text-accent-foreground",
  dark: "bg-linear-to-br from-foreground to-primary-strong text-white",
};

export function BannerCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (i: number) => {
    const el = track.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section aria-label="Promo" className="space-y-3">
      <div
        ref={track}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-card"
      >
        {heroBanners.map((b) => (
          <Link
            key={b.id}
            href={b.href}
            className={cn("flex min-h-44 w-full shrink-0 snap-start flex-col justify-between gap-4 p-5 -outline-offset-4", tones[b.tone])}
          >
            <span>
              <span className="text-sm font-medium">{b.eyebrow}</span>
              <span className="mt-1 block max-w-[20ch] text-2xl leading-tight font-extrabold text-balance">{b.title}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-bold">
              {b.cta} <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
      <div className="-my-3 flex justify-center">
        {heroBanners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Tampilkan promo ${i + 1}`}
            aria-current={active === i}
            className="grid size-11 place-items-center"
          >
            <span className={cn("h-1.5 rounded-full transition-all", active === i ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/40")} />
          </button>
        ))}
      </div>
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4">
        {miniBanners.map((b) => (
          <Link
            key={b.id}
            href={b.href}
            className={cn("flex h-24 w-44 shrink-0 snap-start scroll-ml-4 flex-col justify-between rounded-card p-3 -outline-offset-4", tones[b.tone])}
          >
            <span className="text-xs font-medium">{b.eyebrow}</span>
            <span className="text-sm leading-snug font-bold">{b.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
