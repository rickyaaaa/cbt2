import type { Metadata } from "next";
import { PageTitle } from "@/components/shell/page-title";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Info CPNS" };

export default function InfoPage() {
  return (
    <>
      <PageTitle title="Info CPNS" text="Panduan singkat persiapan. Untuk jadwal dan syarat, selalu rujuk pengumuman resmi BKN dan instansi tujuan." back="/" />
      <ul className="space-y-3">
        {[
          ["Siapkan berkas sebelum pendaftaran dibuka", "Pindai KTP, ijazah, transkrip, dan pasfoto. Samakan ejaan nama di semua dokumen."],
          ["Pilih formasi dengan tenang", "Bandingkan syarat jurusan, lokasi penempatan, dan jumlah formasi sebelum memutuskan."],
          ["Atur waktu di ruang CAT", "Kerjakan TWK dan TIU dengan batas waktu sendiri supaya 45 soal TKP tidak terburu-buru."],
          ["Waspada tawaran kelulusan", "Jangan membayar pihak yang menjanjikan lulus. Hasil ditentukan oleh nilai ujianmu."],
        ].map(([title, text]) => (
          <li key={title}><Card className="p-4"><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></Card></li>
        ))}
      </ul>
    </>
  );
}
