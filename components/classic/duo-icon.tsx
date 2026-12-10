import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Ikon lucide dua warna: garis biru tua, isi biru muda, aksen kuning di belakang. */
export function DuoIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("relative grid size-12 shrink-0 place-items-center", className)} aria-hidden>
      <span className="absolute right-[8%] bottom-[8%] size-[46%] rounded-full bg-accent" />
      <Icon className="relative size-[84%] fill-[#cfe0ee] stroke-primary-deep" strokeWidth={1.6} />
    </span>
  );
}
