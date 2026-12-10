import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PageTitle({ title, text, back }: { title: string; text?: string; back: string }) {
  return (
    <div className="mb-4">
      <div className="-ml-3 flex items-center">
        <Link href={back} aria-label="Kembali" className="grid size-11 shrink-0 place-items-center rounded-control">
          <ArrowLeft className="size-5" aria-hidden />
        </Link>
        <h1 className="text-xl font-extrabold">{title}</h1>
      </div>
      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  );
}
