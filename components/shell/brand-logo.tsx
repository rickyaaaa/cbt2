import { GraduationCap } from "lucide-react";
import { BRAND_NAME } from "@/config/site";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-lg font-extrabold tracking-tight", className)}>
      <span className="grid size-9 place-items-center rounded-[10px] bg-primary text-primary-foreground">
        <GraduationCap className="size-5" aria-hidden />
      </span>
      {BRAND_NAME}
    </span>
  );
}
