import type { Category } from "@/config/exam";

export interface LearningModule {
  id: string;
  category: Category;
  title: string;
  minutes: number;
  summary: string[];
}

export const modules: LearningModule[] = [
  { id: "pancasila", category: "TWK", title: "Pancasila dalam keputusan sehari-hari", minutes: 18, summary: ["Kenali sila dari tindakannya, bukan dari kata kuncinya.", "Musyawarah mengarah ke sila keempat, pembagian yang adil ke sila kelima.", "Kalau dua sila terasa cocok, pilih yang menjadi tujuan utama tindakan."] },
  { id: "uud", category: "TWK", title: "Peta pasal UUD 1945", minutes: 24, summary: ["Kelompokkan pasal berdasarkan tema: negara, warga, lembaga, ekonomi.", "Hafalkan pasal hak warga negara dari 27 sampai 34.", "Bedakan wewenang MK, MA, dan Komisi Yudisial."] },
  { id: "bahasa", category: "TWK", title: "Kalimat efektif dan kata baku", minutes: 15, summary: ["Cari subjek dan predikat lebih dulu.", "Buang kata yang maknanya sama, seperti para peserta-peserta.", "Catat kata baku yang sering tertukar: izin, risiko, praktik, apotek."] },
  { id: "deret", category: "TIU", title: "Membaca pola deret angka", minutes: 21, summary: ["Tulis selisih antar suku. Kalau belum terlihat, tulis selisih dari selisihnya.", "Pola naik turun biasanya berisi dua operasi bergantian.", "Lewati soal yang belum terbaca polanya dalam satu menit."] },
  { id: "silogisme", category: "TIU", title: "Silogisme tanpa pusing", minutes: 19, summary: ["Gambar hubungan semua dan sebagian sebagai lingkaran.", "Jika P maka Q tidak berarti jika Q maka P.", "Pilih kesimpulan yang pasti benar, bukan yang mungkin benar."] },
  { id: "tkp", category: "TKP", title: "Menimbang pilihan TKP", minutes: 22, summary: ["Jawaban terbaik biasanya bertindak langsung dan memberi kepastian.", "Melapor itu baik, tetapi nilainya lebih tinggi kalau disertai tindakan awal.", "Jangan kosongkan TKP karena setiap pilihan bernilai minimal 1."] },
];

export interface LiveClass { id: string; title: string; mentor: string; startHour: number; category: Category }

export const liveClasses: LiveClass[] = [
  { id: "sesi-1", title: "Strategi deret angka TIU", mentor: "Kak Bagas", startHour: 19, category: "TIU" },
  { id: "sesi-2", title: "Membaca pola jawaban TKP", mentor: "Kak Laras", startHour: 20, category: "TKP" },
];

export const upcomingClasses: { title: string; mentor: string; day: string; time: string }[] = [
  { title: "Wewenang lembaga negara", mentor: "Kak Dimas", day: "Besok", time: "19.00" },
  { title: "Soal cerita perbandingan", mentor: "Kak Bagas", day: "Besok", time: "20.00" },
  { title: "Bedah tryout SKD 2026 #1", mentor: "Kak Laras", day: "Lusa", time: "19.00" },
  { title: "Tanya jawab bebas", mentor: "Kak Dimas", day: "Lusa", time: "20.00" },
];

export interface Formation { position: string; agency: string; education: "SMA" | "D3" | "S1"; major: string; location: string; seats: number }

/** Formasi fiktif untuk demo filter. */
export const formations: Formation[] = [
  { position: "Analis Anggaran", agency: "Kementerian Keuangan", education: "S1", major: "Akuntansi", location: "Jakarta", seats: 42 },
  { position: "Pemeriksa Dokumen", agency: "Kementerian Keuangan", education: "D3", major: "Perpajakan", location: "Surabaya", seats: 28 },
  { position: "Penjaga Tahanan", agency: "Kementerian Hukum", education: "SMA", major: "Semua jurusan", location: "Medan", seats: 120 },
  { position: "Analis Hukum", agency: "Kementerian Hukum", education: "S1", major: "Ilmu Hukum", location: "Jakarta", seats: 35 },
  { position: "Perawat", agency: "Kementerian Kesehatan", education: "D3", major: "Keperawatan", location: "Makassar", seats: 64 },
  { position: "Epidemiolog", agency: "Kementerian Kesehatan", education: "S1", major: "Kesehatan Masyarakat", location: "Jakarta", seats: 18 },
  { position: "Penyuluh Agama", agency: "Kementerian Agama", education: "S1", major: "Studi Agama", location: "Surabaya", seats: 40 },
  { position: "Juru Sita", agency: "Mahkamah Agung", education: "SMA", major: "Semua jurusan", location: "Makassar", seats: 22 },
  { position: "Statistisi", agency: "Badan Pusat Statistik", education: "S1", major: "Statistika", location: "Medan", seats: 31 },
  { position: "Pengolah Data", agency: "Badan Pusat Statistik", education: "D3", major: "Teknik Informatika", location: "Jakarta", seats: 26 },
  { position: "Guru Kelas", agency: "Pemerintah Daerah", education: "S1", major: "PGSD", location: "Surabaya", seats: 85 },
  { position: "Pranata Arsip", agency: "Pemerintah Daerah", education: "D3", major: "Kearsipan", location: "Medan", seats: 14 },
];
