import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  primary: "bg-primary-soft text-primary-strong",
  accent: "bg-accent text-accent-foreground",
  warning: "bg-accent-soft text-accent-foreground",
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
  muted: "bg-muted text-muted-foreground",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "primary", className, ...props }: React.ComponentProps<"span"> & { tone?: BadgeTone }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold", tones[tone], className)} {...props} />;
}
