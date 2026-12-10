import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, text, children }: {
  icon: LucideIcon; title: string; text: string; children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <Icon className="size-10 text-primary" strokeWidth={1.5} aria-hidden />
      <p className="mt-4 font-bold">{title}</p>
      <p className="mt-1 mb-5 text-sm text-muted-foreground">{text}</p>
      {children}
    </div>
  );
}
