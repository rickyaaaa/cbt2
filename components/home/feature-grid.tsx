"use client";

import Link from "next/link";
import {
  BookOpen, Building2, Calculator, FileBadge, LayoutGrid, Library, MessagesSquare,
  Newspaper, PencilLine, Target, Timer, Trophy, Video, type LucideIcon,
} from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface Feature { label: string; href: string; icon: LucideIcon }

const main: Feature[] = [
  { label: "Formasi CPNS", href: "/formasi", icon: Building2 },
  { label: "Sertifikat TOEFL", href: "/toefl", icon: FileBadge },
  { label: "Latsol", href: "/latsol", icon: PencilLine },
  { label: "Materi", href: "/materi", icon: BookOpen },
  { label: "Drilling Soal", href: "/drilling", icon: Target },
  { label: "Tryout", href: "/tryout", icon: Timer },
  { label: "Live Class", href: "/live-class", icon: Video },
];

const more: Feature[] = [
  { label: "Ranking", href: "/ranking/skd-2026-1", icon: Trophy },
  { label: "Bank Soal", href: "/latsol", icon: Library },
  { label: "Kalkulator Passing Grade", href: "/kalkulator", icon: Calculator },
  { label: "Info CPNS", href: "/info", icon: Newspaper },
  { label: "Grup Belajar", href: "/grup", icon: MessagesSquare },
];

const tile = "flex min-h-24 w-full flex-col items-center gap-2 rounded-card py-1 text-center text-xs leading-tight font-medium";

function TileBody({ label, icon: Icon }: { label: string; icon: LucideIcon }) {
  return (
    <>
      <span className="grid size-14 place-items-center rounded-card bg-primary-soft text-primary-strong">
        <Icon className="size-6" aria-hidden />
      </span>
      {label}
    </>
  );
}

export function FeatureGrid() {
  return (
    <section aria-label="Fitur">
      <ul className="grid grid-cols-4 gap-x-2 gap-y-3">
        {main.map((f) => (
          <li key={f.label}>
            <Link href={f.href} className={tile}><TileBody {...f} /></Link>
          </li>
        ))}
        <li>
          <Sheet>
            <SheetTrigger className={tile}><TileBody label="Lainnya" icon={LayoutGrid} /></SheetTrigger>
            <SheetContent title="Fitur lainnya">
              <ul className="grid grid-cols-3 gap-3 pt-2">
                {more.map((f) => (
                  <li key={f.label}>
                    <SheetClose asChild>
                      <Link href={f.href} className={tile}><TileBody {...f} /></Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </li>
      </ul>
    </section>
  );
}
