export const tryoutCategories = ["SKD 2026", "SKD 2025", "SKB", "PPPK"] as const;
export type TryoutCategory = (typeof tryoutCategories)[number];

export interface Tryout {
  id: string;
  name: string;
  category: TryoutCategory;
  premium: boolean;
  note: string;
}

export const tryouts: Tryout[] = [
  { id: "skd-2026-1", name: "Tryout SKD 2026 #1", category: "SKD 2026", premium: false, note: "Paket pembuka untuk mengukur kemampuan awal" },
  { id: "skd-2026-2", name: "Tryout SKD 2026 #2", category: "SKD 2026", premium: true, note: "Latihan menjaga ritme pengerjaan" },
  { id: "skd-2026-3", name: "Tryout SKD 2026 #3", category: "SKD 2026", premium: true, note: "Fokus ketelitian hitungan TIU" },
  { id: "skd-2026-4", name: "Tryout SKD 2026 #4", category: "SKD 2026", premium: true, note: "Simulasi akhir sebelum hari ujian" },
  { id: "skd-2025-1", name: "Tryout SKD 2025 #1", category: "SKD 2025", premium: false, note: "Pemanasan dengan pola tahun lalu" },
  { id: "skd-2025-2", name: "Tryout SKD 2025 #2", category: "SKD 2025", premium: true, note: "Campuran soal mudah dan menengah" },
  { id: "skb-administrasi", name: "Tryout SKB Administrasi", category: "SKB", premium: true, note: "Untuk pelamar jabatan administrasi" },
  { id: "skb-guru", name: "Tryout SKB Guru", category: "SKB", premium: true, note: "Untuk pelamar jabatan pendidik" },
  { id: "pppk-teknis", name: "Tryout PPPK Teknis", category: "PPPK", premium: false, note: "Pengenalan format ujian PPPK" },
  { id: "pppk-kesehatan", name: "Tryout PPPK Kesehatan", category: "PPPK", premium: true, note: "Untuk pelamar tenaga kesehatan" },
];

export const getTryout = (id: string) => tryouts.find((t) => t.id === id);
