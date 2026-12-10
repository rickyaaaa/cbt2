"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck, CircleX, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useNow } from "@/lib/hooks/use-now";
import { getMethod, paymentMethods, promoCodes, type PaymentMethodId, type StudyPackage } from "@/lib/mock/packages";
import type { Transaction } from "@/lib/mock/transactions";
import { effectiveStatus, usePurchaseStore } from "@/lib/store/purchase-store";
import { cn, formatDuration, formatRupiah } from "@/lib/utils";

const groups = [...new Set(paymentMethods.map((m) => m.group))];

function seedOf(text: string) {
  return [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
}

/** Pola kotak acak, sengaja bukan QR yang bisa dipindai. */
function QrPlaceholder({ seed }: { seed: string }) {
  let state = seedOf(seed);
  const cells = Array.from({ length: 21 * 21 }, () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state >>> 31 === 1;
  });
  return (
    <figure className="text-center">
      <svg viewBox="-1 -1 23 23" className="mx-auto w-52 rounded-card border bg-white" role="img" aria-label="Contoh kode QR">
        {cells.map((on, i) => on && <rect key={i} x={i % 21} y={Math.floor(i / 21)} width="1" height="1" fill="#16202e" />)}
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">QR contoh, tidak bisa dipindai</figcaption>
    </figure>
  );
}

function OrderForm({ pkg }: { pkg: StudyPackage }) {
  const router = useRouter();
  const create = usePurchaseStore((s) => s.createTransaction);
  const [method, setMethod] = useState<PaymentMethodId>("qris");
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [error, setError] = useState("");

  const discount = applied ? Math.round((pkg.price * promoCodes[applied]) / 100) : 0;
  const total = pkg.price - discount;

  const applyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    const valid = Object.hasOwn(promoCodes, normalized);
    setApplied(valid ? normalized : null);
    setError(valid ? "" : "Kode tidak ditemukan. Coba LOLOS10.");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold">Checkout</h1>
      <Card className="p-4">
        <h2 className="font-bold">{pkg.name}</h2>
        <p className="text-sm text-muted-foreground">Aktif {pkg.durationDays} hari sejak pembayaran berhasil</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt>Harga normal</dt><dd><s className="text-muted-foreground">{formatRupiah(pkg.originalPrice)}</s></dd></div>
          <div className="flex justify-between"><dt>Harga promo</dt><dd>{formatRupiah(pkg.price)}</dd></div>
          {applied && <div className="flex justify-between text-success"><dt>Kode {applied}</dt><dd>-{formatRupiah(discount)}</dd></div>}
          <div className="flex justify-between border-t pt-3 text-base font-extrabold"><dt>Total bayar</dt><dd>{formatRupiah(total)}</dd></div>
        </dl>
      </Card>
      <form onSubmit={applyCode}>
        <label htmlFor="promo" className="text-sm font-semibold">Kode promo</label>
        <div className="mt-1.5 flex gap-2">
          <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Contoh: LOLOS10" aria-describedby="promo-status"
            className="h-11 min-w-0 flex-1 rounded-[12px] border bg-card px-4 text-base uppercase placeholder:normal-case" />
          <Button type="submit" variant="soft" disabled={!code.trim()}>Pakai</Button>
        </div>
        <p id="promo-status" role="status" className={cn("mt-1.5 text-xs", error ? "text-danger" : "text-success")}>
          {error || (applied && `Kode dipakai, hemat ${promoCodes[applied]}%.`)}
        </p>
      </form>
      {groups.map((group) => (
        <fieldset key={group}>
          <legend className="mb-2 text-sm font-semibold">{group}</legend>
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.filter((m) => m.group === group).map((m) => (
              <label key={m.id} className={cn(
                "flex min-h-12 cursor-pointer items-center gap-2 rounded-card border bg-card px-4 text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-primary",
                method === m.id && "border-primary bg-primary-soft",
              )}>
                <input type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} className="size-4 accent-primary" />
                {m.label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <Button size="lg" className="w-full" onClick={() => router.replace(`/checkout/${pkg.id}?trx=${create(pkg.id, method, total).id}`)}>
        Bayar {formatRupiah(total)}
      </Button>
    </div>
  );
}

function Waiting({ trx }: { trx: Transaction }) {
  const now = useNow();
  const pay = usePurchaseStore((s) => s.pay);
  const cancel = usePurchaseStore((s) => s.cancel);
  const [copied, setCopied] = useState("");
  const method = getMethod(trx.method);
  const va = `8808${String(seedOf(trx.id)).padStart(10, "0").slice(0, 10)}`;

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(`${label} disalin`);
    } catch {
      setCopied("Gagal menyalin, salin manual ya");
    }
  };

  const row = (label: string, shown: string, raw: string) => (
    <div className="flex items-center justify-between gap-3">
      <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-lg font-extrabold tabular-nums">{shown}</p></div>
      <Button variant="soft" onClick={() => copy(label, raw)} aria-label={`Salin ${label}`}><Copy aria-hidden />Salin</Button>
    </div>
  );

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold">Menunggu pembayaran</h1>
      <div className="rounded-card bg-accent-soft p-4 text-center text-accent-foreground">
        <p className="text-sm">Selesaikan dalam</p>
        <p className="text-3xl font-extrabold tabular-nums">{now === null ? "--:--:--" : formatDuration(Date.parse(trx.expiresAt) - now)}</p>
      </div>
      <Card className="space-y-4 p-4">
        <p className="font-bold">{method.label}</p>
        {method.kind === "qr" ? <QrPlaceholder seed={trx.id} /> : row("Nomor VA contoh", va.replace(/(\d{4})(?=\d)/g, "$1 "), va)}
        {row("Total bayar", formatRupiah(trx.total), String(trx.total))}
        <p role="status" className="min-h-5 text-sm text-success">{copied}</p>
      </Card>
      <p className="text-center text-xs text-muted-foreground">Mode demo. Jangan kirim uang ke nomor atau QR ini.</p>
      <Button size="lg" className="w-full" onClick={() => pay(trx.id)}>Simulasikan Pembayaran Berhasil</Button>
      <Button variant="ghost" className="w-full text-danger" onClick={() => cancel(trx.id)}>Batalkan transaksi</Button>
    </div>
  );
}

export function Checkout({ pkg }: { pkg: StudyPackage }) {
  const trxId = useSearchParams().get("trx");
  const trx = usePurchaseStore((s) => s.transactions.find((t) => t.id === trxId && t.packageId === pkg.id));
  if (!trx) return <OrderForm pkg={pkg} />;
  const status = effectiveStatus(trx);
  if (status === "pending") return <Waiting trx={trx} />;
  if (status === "success") {
    return (
      <EmptyState icon={CircleCheck} title="Pembayaran berhasil" text={`${pkg.name} sudah aktif. Semua tryout premium terbuka untukmu.`}>
        <div className="w-full space-y-3">
          <Button asChild size="lg" className="w-full"><Link href="/tryout">Mulai tryout</Link></Button>
          <Button asChild size="lg" variant="outline" className="w-full"><Link href="/purchase?tab=aktif">Lihat paket aktif</Link></Button>
        </div>
      </EmptyState>
    );
  }
  return (
    <EmptyState icon={CircleX} title={status === "expired" ? "Waktu pembayaran habis" : "Transaksi dibatalkan"} text="Kamu bisa membuat pesanan baru kapan saja.">
      <Button asChild><Link href={`/checkout/${pkg.id}`}>Pesan lagi</Link></Button>
    </EmptyState>
  );
}
