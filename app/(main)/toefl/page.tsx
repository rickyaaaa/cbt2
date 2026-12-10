import type { Metadata } from "next";
import { ToeflRegister } from "@/components/features/toefl-register";
import { PageTitle } from "@/components/shell/page-title";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Sertifikat TOEFL" };

export default function ToeflPage() {
  return (
    <>
      <PageTitle title="Sertifikat TOEFL" text="Sebagian instansi meminta bukti kemampuan bahasa Inggris. Cek syarat formasimu sebelum mendaftar." back="/" />
      <div className="space-y-5">
        <Card className="divide-y">
          {[
            ["Listening", "Memahami percakapan dan kuliah singkat"],
            ["Structure", "Tata bahasa dan susunan kalimat"],
            ["Reading", "Memahami bacaan akademik"],
          ].map(([name, note]) => (
            <div key={name} className="p-4"><h2 className="font-bold">{name}</h2><p className="text-sm text-muted-foreground">{note}</p></div>
          ))}
        </Card>
        <section>
          <h2 className="mb-2 font-bold">Alur tes</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm marker:font-bold">
            <li>Daftar dan pilih jadwal.</li>
            <li>Kerjakan latihan singkat untuk mengenal formatnya.</li>
            <li>Ikuti tes sesuai jadwal.</li>
            <li>Unduh hasil dari halaman Akun.</li>
          </ol>
        </section>
        <ToeflRegister />
        <p className="text-xs text-muted-foreground">TOEFL adalah merek terdaftar ETS. Halaman ini contoh dan tidak berafiliasi dengan ETS.</p>
      </div>
    </>
  );
}
