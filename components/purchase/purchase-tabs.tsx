"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LockKeyhole, PackageOpen, ReceiptText } from "lucide-react";
import { ProgramCard, PromoCard } from "@/components/classic/promo";
import { PackageList } from "@/components/purchase/package-list";
import { ThemeSwitch } from "@/components/theme-switch";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getMethod, getPackage } from "@/lib/mock/packages";
import type { TransactionStatus } from "@/lib/mock/transactions";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { activeSubscriptions, effectiveStatus, usePurchaseStore } from "@/lib/store/purchase-store";
import { cn, formatDate, formatRupiah } from "@/lib/utils";

const statuses: { id: TransactionStatus; label: string; tone: BadgeTone }[] = [
  { id: "pending", label: "Pending", tone: "warning" },
  { id: "success", label: "Success", tone: "success" },
  { id: "expired", label: "Expired", tone: "muted" },
  { id: "canceled", label: "Canceled", tone: "danger" },
];

function LoginPrompt() {
  return (
    <EmptyState icon={LockKeyhole} title="Login dulu, ya" text="Riwayat dan paketmu tersimpan di akun.">
      <Button asChild><Link href="/welcome?next=/purchase">Login Sekarang</Link></Button>
    </EmptyState>
  );
}

function History() {
  const transactions = usePurchaseStore((s) => s.transactions);
  const [filter, setFilter] = useState<TransactionStatus | null>(null);
  const list = transactions.filter((t) => !filter || effectiveStatus(t) === filter);
  return (
    <>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 classic:lg:mx-0 classic:lg:px-0" role="group" aria-label="Filter status">
        {statuses.map((s) => (
          <button key={s.id} type="button" aria-pressed={filter === s.id} onClick={() => setFilter(filter === s.id ? null : s.id)}
            className={cn("min-h-11 shrink-0 rounded-full border bg-card px-4 text-sm font-semibold", filter === s.id && "border-primary bg-primary-soft text-primary-strong")}>
            {s.label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState icon={ReceiptText} title="Belum ada riwayat pembelian" text={filter ? "Tidak ada transaksi dengan status ini." : "Transaksimu akan muncul di sini."} />
      ) : (
        <ul className="mt-3 space-y-3">
          {list.map((t) => {
            const status = statuses.find((s) => s.id === effectiveStatus(t))!;
            return (
              <li key={t.id}>
                <Card className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-bold">{getPackage(t.packageId)?.name}</p>
                    <Badge tone={status.tone}>{status.label}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{t.id}</p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{formatDate(t.createdAt)}, {getMethod(t.method).label}</span>
                    <span className="font-bold">{formatRupiah(t.total)}</span>
                  </div>
                  {status.id === "pending" && (
                    <Button asChild variant="soft" className="mt-3 w-full"><Link href={`/checkout/${t.packageId}?trx=${t.id}`}>Lanjutkan pembayaran</Link></Button>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function ActivePackages({ onBuy }: { onBuy: () => void }) {
  const transactions = usePurchaseStore((s) => s.transactions);
  const active = activeSubscriptions(transactions);
  if (active.length === 0) {
    return (
      <EmptyState icon={PackageOpen} title="Belum ada paket aktif" text="Pilih paket untuk membuka semua tryout premium.">
        <Button onClick={onBuy}>Lihat paket</Button>
      </EmptyState>
    );
  }
  return (
    <ul className="space-y-3">
      {active.map(({ transaction, pkg, end, daysLeft }) => {
        const used = pkg.durationDays - daysLeft;
        return (
          <li key={transaction.id}>
            <Card className="p-4">
              <div className="flex items-start justify-between gap-3"><p className="font-bold">{pkg.name}</p><Badge tone="success">Aktif</Badge></div>
              <p className="mt-1 mb-3 text-sm text-muted-foreground">Berlaku sampai {formatDate(end)}</p>
              <Progress value={used} max={pkg.durationDays} label="Masa paket terpakai" />
              <p className="mt-2 text-xs text-muted-foreground">Hari ke-{used + 1} dari {pkg.durationDays}, sisa {daysLeft} hari</p>
              <Button asChild className="mt-4 w-full"><Link href="/tryout">Mulai tryout</Link></Button>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

export function PurchaseTabs() {
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  const [tab, setTab] = useState("beli");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    if (requested === "riwayat" || requested === "aktif") setTab(requested);
  }, []);

  const gated = (node: React.ReactNode) => (!hydrated ? <Skeleton className="h-40" /> : user ? node : <LoginPrompt />);

  return (
    <Tabs value={tab} onValueChange={setTab} className="modern:-mt-4">
      <TabsList aria-label="Pembelian" className={hydrated && user ? "" : "classic:hidden"}>
        <TabsTrigger value="beli">Beli Paket</TabsTrigger>
        <TabsTrigger value="riwayat">Riwayat</TabsTrigger>
        <TabsTrigger value="aktif">Paket Aktif</TabsTrigger>
      </TabsList>
      <TabsContent value="beli" className={hydrated && user ? "" : "classic:pt-0"}>
        <ThemeSwitch classic={<div className="space-y-4"><PromoCard /><ProgramCard /></div>} modern={<PackageList />} />
      </TabsContent>
      <TabsContent value="riwayat">{gated(<History />)}</TabsContent>
      <TabsContent value="aktif">{gated(<ActivePackages onBuy={() => setTab("beli")} />)}</TabsContent>
    </Tabs>
  );
}
