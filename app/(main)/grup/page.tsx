import type { Metadata } from "next";
import { PageTitle } from "@/components/shell/page-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Grup Belajar" };

export default function GrupPage() {
  return (
    <>
      <PageTitle title="Grup Belajar" text="Belajar bareng peserta dengan target yang sama." back="/" />
      <ul className="space-y-3">
        {[
          ["Pejuang SKD 2026", "Bahas satu soal setiap pagi"],
          ["Ruang TIU", "Khusus hitungan, deret, dan logika"],
          ["Calon Guru ASN", "Persiapan SKB dan berbagi pengalaman"],
        ].map(([name, note]) => (
          <li key={name}>
            <Card className="flex items-center gap-3 p-4">
              <div className="flex-1"><h2 className="font-bold">{name}</h2><p className="text-sm text-muted-foreground">{note}</p></div>
              <Button asChild variant="soft"><a href={whatsappUrl} target="_blank" rel="noreferrer">Gabung</a></Button>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
