import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/shell/page-title";
import { StartButton } from "@/components/tryout/start-button";
import { Card } from "@/components/ui/card";
import { CATEGORIES, examConfig } from "@/config/exam";
import { getTryout, tryouts } from "@/lib/mock/tryouts";

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => tryouts.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getTryout((await params).id)?.name };
}

const rules = [
  "Waktu terus berjalan walau halaman ditutup atau dimuat ulang.",
  "Jawaban tersimpan otomatis di perangkat ini.",
  "Tandai ragu-ragu untuk soal yang ingin kamu cek lagi.",
  "Saat waktu habis, jawabanmu dikumpulkan otomatis.",
  `TWK dan TIU bernilai ${examConfig.correctPoint} bila benar. TKP bernilai ${examConfig.tkpMinPoint} sampai ${examConfig.tkpMaxPoint} sesuai pilihan.`,
];

export default async function TryoutDetailPage({ params }: Props) {
  const tryout = getTryout((await params).id);
  if (!tryout) notFound();

  return (
    <>
      <PageTitle title={tryout.name} text={tryout.note} back="/tryout" />
      <div className="space-y-5">
        <Card className="grid grid-cols-2 divide-x p-4 text-center">
          <p><span className="block text-2xl font-extrabold">{examConfig.totalQuestions}</span><span className="text-sm text-muted-foreground">soal</span></p>
          <p><span className="block text-2xl font-extrabold">{examConfig.durationMinutes}</span><span className="text-sm text-muted-foreground">menit</span></p>
        </Card>
        <section>
          <h2 className="mb-2 font-bold">Komposisi dan passing grade</h2>
          <Card className="overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted text-left text-xs">
                <tr><th className="px-4 py-2">Kategori</th><th className="px-2 py-2 text-right">Soal</th><th className="px-4 py-2 text-right">Nilai minimal</th></tr>
              </thead>
              <tbody className="divide-y">
                {CATEGORIES.map((c) => {
                  const item = examConfig.categories[c];
                  return (
                    <tr key={c}>
                      <td className="px-4 py-3"><span className="font-bold">{c}</span><span className="block text-xs text-muted-foreground">{item.label}</span></td>
                      <td className="px-2 py-3 text-right tabular-nums">{item.count}</td>
                      <td className="px-4 py-3 text-right font-bold tabular-nums">{item.passing}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        </section>
        <section>
          <h2 className="mb-2 font-bold">Sebelum mulai</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm marker:text-primary">
            {rules.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
        {(tryout.category === "SKB" || tryout.category === "PPPK") && (
          <p className="rounded-card bg-accent-soft p-3 text-sm text-accent-foreground">Versi demo memakai bank soal SKD untuk paket {tryout.category}.</p>
        )}
        <StartButton tryout={tryout} />
      </div>
    </>
  );
}
