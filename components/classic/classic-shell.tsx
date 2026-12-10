"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, ReceiptText, SquareStack, UserRound, type LucideIcon } from "lucide-react";
import { DuoIcon } from "@/components/classic/duo-icon";
import { mainFeatures, moreFeatures } from "@/components/classic/features";
import { BrandLogo } from "@/components/shell/brand-logo";
import { useAppStore, useHydrated } from "@/lib/store/app-store";
import { cn } from "@/lib/utils";

const tabs: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Beranda", icon: House },
  { href: "/activity", label: "Aktivitas", icon: CalendarDays },
  { href: "/purchase", label: "Pembelian", icon: ReceiptText },
  { href: "/account", label: "Akun", icon: UserRound },
];

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

/** Header hanya tampil di desktop. Di HP navigasi sepenuhnya lewat bottom nav. */
export function ClassicHeader() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const user = useAppStore((s) => s.user);
  const account = hydrated ? user : null;

  return (
    <header className="fixed inset-x-0 top-0 z-30 hidden border-b bg-card lg:block">
      <div className="app-width grid h-[63px] grid-cols-[244px_1fr_auto] items-center gap-4 px-4">
        <Link href="/" aria-label="Ke beranda" className="flex min-h-11 items-center rounded-control">
          <BrandLogo className="text-xl text-primary-deep" />
        </Link>
        <nav aria-label="Navigasi utama" className="flex gap-4">
          {tabs.map((t) => {
            const active = isActive(pathname, t.href);
            return (
              <Link key={t.href} href={t.href} aria-current={active ? "page" : undefined} className="flex min-h-11 items-center rounded-control">
                <span className={cn("rounded-[8px] px-2.5 py-1.5 text-xs font-semibold text-muted-foreground", active && "bg-primary-soft text-primary-strong")}>{t.label}</span>
              </Link>
            );
          })}
        </nav>
        <Link href={account ? "/account" : "/welcome"} className="flex h-[50px] min-w-40 items-center gap-3 rounded-full border py-1 pr-4 pl-1">
          <span className="grid size-10 place-items-center rounded-full border-2 bg-muted text-sm font-bold text-primary-strong">
            {account ? account.name.charAt(0) : <UserRound className="size-5 text-muted-foreground" aria-hidden />}
          </span>
          <span className="text-xs font-semibold">
            <span className="block max-w-32 truncate">{account ? account.name : "Guest User"}</span>
            {account ? (
              <span className="block font-normal text-muted-foreground">Target {account.target}</span>
            ) : (
              <span className="mt-0.5 inline-block rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">Login Sekarang</span>
            )}
          </span>
        </Link>
      </div>
    </header>
  );
}

export function ClassicSidebar() {
  const pathname = usePathname();
  const features = [...mainFeatures.filter((f) => f.href !== "/tryout"), ...moreFeatures];
  return (
    <aside className="sticky top-20 hidden self-start rounded-card border bg-card p-4 lg:block">
      <nav aria-label="Fitur">
        <ul className="space-y-1">
          <li>
            <Link href="/tryout" className="flex h-11 items-center gap-3 rounded-card border-2 border-primary bg-linear-to-r from-primary-strong to-[#6a9ec6] px-2.5 text-sm font-semibold text-white">
              <SquareStack className="size-6" strokeWidth={1.8} aria-hidden />Mulai Tryout
            </Link>
          </li>
          {features.map((f) => {
            const active = pathname.startsWith(f.href) && f.label !== "Bank Soal";
            return (
              <li key={f.label}>
                <Link href={f.href} aria-current={active ? "page" : undefined}
                  className={cn("flex h-11 items-center gap-3 rounded-card px-3 text-sm font-medium text-muted-foreground hover:bg-primary-tint", active && "bg-primary-soft text-primary-strong")}>
                  <DuoIcon icon={f.icon} className="size-6" />
                  <span className="truncate">{f.short ?? f.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

function Tab({ href, label, icon: Icon, active }: (typeof tabs)[number] & { active: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-16 flex-col items-center justify-center gap-0.5 border-t-4 border-transparent pb-1 text-xs font-bold text-[#6b7280] -outline-offset-2",
        active && "border-primary-strong bg-linear-to-b from-primary-soft to-transparent text-primary-strong",
      )}>
      <Icon className={cn("size-8 fill-[#9ca3af] stroke-card", active && "fill-primary-strong")} strokeWidth={1.6} aria-hidden />
      {label}
    </Link>
  );
}

export function ClassicBottomNav() {
  const pathname = usePathname();
  const tab = (i: number) => <li><Tab {...tabs[i]} active={isActive(pathname, tabs[i].href)} /></li>;
  return (
    <nav aria-label="Navigasi utama" className="fixed inset-x-0 bottom-0 z-30 bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_8px_rgb(17_24_39/0.1)] lg:hidden">
      <ul className="grid grid-cols-5">
        {tab(0)}
        {tab(1)}
        <li>
          <Link href="/tryout" aria-current={pathname.startsWith("/tryout") ? "page" : undefined}
            className="relative flex h-16 flex-col items-center justify-end pb-2 text-xs font-bold text-[#6b7280] aria-[current=page]:text-primary-strong">
            <span className="absolute -top-5 grid size-13 place-items-center rounded-full border bg-card shadow-md"><DuoIcon icon={SquareStack} className="size-9" /></span>
            Tryout
          </Link>
        </li>
        {tab(2)}
        {tab(3)}
      </ul>
    </nav>
  );
}
