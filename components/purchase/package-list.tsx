"use client";

import Link from "next/link";
import { Check, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/config/site";
import { useNow } from "@/lib/hooks/use-now";
import { discountPercent, packages } from "@/lib/mock/packages";
import { formatDuration, formatRupiah } from "@/lib/utils";

function PromoBanner() {
  const now = useNow();
  const left = now === null ? null : new Date(now).setHours(24, 0, 0, 0) - now;
  return (
    <div className="flex items-center justify-between gap-3 rounded-card bg-accent p-4 text-accent-foreground">
      <p className="text-lg leading-tight font-extrabold text-balance">{site.promoDiscountLabel}</p>
      <p className="shrink-0 text-right text-xs font-medium">
        Berakhir dalam
        <span className="block text-xl font-extrabold tabular-nums">{left === null ? "--:--:--" : formatDuration(left)}</span>
      </p>
    </div>
  );
}

export function PackageList() {
  return (
    <div className="space-y-4">
      <PromoBanner />
      <div className="rounded-card bg-linear-to-br from-primary to-primary-strong p-5 text-primary-foreground">
        <h2 className="text-xl leading-tight font-extrabold text-balance">Program Intensif SKD CPNS 2026/2027</h2>
        <p className="mt-2 text-sm">Tryout berkala, live class malam, dan mentor yang membantumu membaca hasil.</p>
      </div>
      {packages.map((p) => (
        <Card key={p.id} className={p.badges.length ? "border-primary p-4" : "p-4"}>
          {p.badges.length > 0 && (
            <div className="mb-2 flex gap-2">
              {p.badges.map((b) => (
                <Badge key={b} tone={b === "HOT" ? "danger" : "accent"}>
                  {b === "HOT" && <Flame className="size-3" aria-hidden />}{b}
                </Badge>
              ))}
            </div>
          )}
          <h3 className="text-lg font-extrabold">{p.name}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2">
            <span className="text-2xl font-extrabold text-primary">{formatRupiah(p.price)}</span>
            <s className="text-sm text-muted-foreground">{formatRupiah(p.originalPrice)}</s>
            <Badge tone="warning">Hemat {discountPercent(p)}%</Badge>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.features.map((f) => (
              <li key={f} className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                <Check className="size-3 text-success" aria-hidden />{f}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-4 w-full"><Link href={`/checkout/${p.id}`} aria-label={`Beli ${p.name}`}>Beli Sekarang</Link></Button>
        </Card>
      ))}
    </div>
  );
}
