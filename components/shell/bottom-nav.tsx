"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, House, ShoppingBag, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Beranda", icon: House },
  { href: "/activity", label: "Aktivitas", icon: ClipboardList },
  { href: "/purchase", label: "Pembelian", icon: ShoppingBag },
  { href: "/account", label: "Akun", icon: UserRound },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigasi utama" className="fixed inset-x-0 bottom-0 z-30">
      <ul className="app-width grid grid-cols-4 border-t bg-card pb-[env(safe-area-inset-bottom)]">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground -outline-offset-2",
                  active && "font-bold text-primary",
                )}
              >
                <Icon className="size-5" strokeWidth={active ? 2.5 : 2} aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
