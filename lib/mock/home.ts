export interface Banner {
  id: string;
  eyebrow: string;
  title: string;
  cta: string;
  href: string;
  tone: "primary" | "accent" | "dark";
}

export const heroBanners: Banner[] = [
  { id: "paket", eyebrow: "Promo akhir tahun", title: "Satu paket untuk belajar sampai hari ujian", cta: "Lihat paket", href: "/purchase", tone: "primary" },
  { id: "gratis", eyebrow: "Tanpa biaya", title: "Ukur kemampuanmu lewat tryout SKD gratis", cta: "Coba sekarang", href: "/tryout", tone: "dark" },
  { id: "live", eyebrow: "Setiap malam, 19.00 WIB", title: "Bahas soal sulit bareng mentor di live class", cta: "Cek jadwal", href: "/live-class", tone: "accent" },
];

export const miniBanners: Banner[] = [
  { id: "tkp", eyebrow: "Drilling", title: "Kejar skor TKP di atas 166", cta: "Mulai", href: "/drilling", tone: "accent" },
  { id: "formasi", eyebrow: "Formasi", title: "Cari jabatan sesuai ijazahmu", cta: "Cari", href: "/formasi", tone: "primary" },
  { id: "materi", eyebrow: "Materi", title: "Rangkuman TWK sekali duduk", cta: "Baca", href: "/materi", tone: "dark" },
  { id: "toefl", eyebrow: "TOEFL", title: "Siapkan sertifikat bahasa", cta: "Info", href: "/toefl", tone: "accent" },
];

export const agencies = [
  "Kementerian Keuangan",
  "Kementerian Hukum",
  "Kementerian Kesehatan",
  "Kementerian Agama",
  "Mahkamah Agung",
  "Kejaksaan Agung",
  "Badan Pusat Statistik",
  "Pemerintah Daerah",
] as const;
