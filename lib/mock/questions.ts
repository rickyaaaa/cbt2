import { CATEGORIES, examConfig, type Category } from "@/config/exam";
import { shuffle } from "@/lib/random";
import { manualQuestions, type RawQuestion } from "./questions-manual";

export interface QuestionOption {
  text: string;
  points: number;
}

export interface Question {
  id: string;
  category: Category;
  subtopic: string;
  text: string;
  options: QuestionOption[];
  /** Indeks opsi dengan poin tertinggi. */
  answer: number;
  explanation: string;
}

type Options = RawQuestion["options"];

/** Jawaban benar dan empat pengecoh dari daftar fakta yang sama. */
function pick(correct: string, pool: string[], seed: string): Options {
  const others = shuffle(pool.filter((p) => p !== correct), seed);
  return [correct, others[0], others[1], others[2], others[3]];
}

const articles: [string, string][] = [
  ["Pasal 27", "hak atas pekerjaan dan penghidupan yang layak"],
  ["Pasal 28", "kemerdekaan berserikat dan berkumpul"],
  ["Pasal 29", "kemerdekaan memeluk agama dan beribadah"],
  ["Pasal 30", "usaha pertahanan dan keamanan negara"],
  ["Pasal 31", "hak mendapat pendidikan"],
  ["Pasal 32", "pemajuan kebudayaan nasional"],
  ["Pasal 34", "pemeliharaan fakir miskin dan anak terlantar"],
  ["Pasal 35", "bendera negara"],
  ["Pasal 36", "bahasa negara"],
];

const symbols: [string, string][] = [
  ["Bintang", "Ketuhanan Yang Maha Esa"],
  ["Rantai", "Kemanusiaan yang adil dan beradab"],
  ["Pohon beringin", "Persatuan Indonesia"],
  ["Kepala banteng", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan"],
  ["Padi dan kapas", "Keadilan sosial bagi seluruh rakyat Indonesia"],
];

const institutions: [string, string][] = [
  ["DPR", "membentuk undang-undang bersama presiden"],
  ["BPK", "memeriksa pengelolaan dan tanggung jawab keuangan negara"],
  ["Komisi Yudisial", "mengusulkan pengangkatan hakim agung"],
  ["Mahkamah Agung", "mengadili perkara pada tingkat kasasi"],
];
const institutionPool = [...institutions.map(([name]) => name), "Mahkamah Konstitusi", "DPD"];

const twk: RawQuestion[] = [
  ...articles.map(([pasal, isi]): RawQuestion => ({
    category: "TWK",
    subtopic: "UUD 1945",
    text: `Ketentuan tentang ${isi} tercantum dalam UUD 1945 ...`,
    options: pick(pasal, articles.map(([p]) => p), pasal),
    explanation: `${pasal} UUD 1945 mengatur ${isi}.`,
  })),
  ...symbols.map(([simbol, sila]): RawQuestion => ({
    category: "TWK",
    subtopic: "Pancasila",
    text: `Pada perisai Garuda Pancasila, gambar ${simbol.toLowerCase()} melambangkan sila ...`,
    options: pick(sila, symbols.map(([, s]) => s), simbol),
    explanation: `${simbol} adalah lambang sila "${sila}".`,
  })),
  ...institutions.map(([nama, wewenang]): RawQuestion => ({
    category: "TWK",
    subtopic: "Lembaga Negara",
    text: `Lembaga negara yang berwenang ${wewenang} adalah ...`,
    options: pick(nama, institutionPool, nama),
    explanation: `Wewenang ${wewenang} dimiliki ${nama}.`,
  })),
];

function numeric(n: number, step: number, unit = ""): Options {
  const f = (v: number) => `${v.toLocaleString("id-ID")}${unit}`;
  return [f(n), f(n + step), f(n - step), f(n + 2 * step), f(n + 3 * step)];
}

const tiu: RawQuestion[] = [0, 1, 2, 3, 4].flatMap((i): RawQuestion[] => {
  const up = 5 + i;
  const down = 2 + (i % 2);
  const series = [4 + i * 3];
  for (let k = 0; k < 6; k++) series.push(series[k] + (k % 2 === 0 ? up : -down));

  const pct = [15, 20, 25, 30, 40][i];
  const applicants = [400, 350, 280, 260, 450][i];
  const failed = applicants - (applicants * pct) / 100;

  const speed = [48, 54, 60, 72, 80][i];
  const minutes = [75, 100, 40, 50, 45][i];
  const distance = (speed * minutes) / 60;

  const [a, b, part] = [[2, 3, 14], [3, 4, 12], [4, 5, 9], [5, 7, 8], [3, 8, 11]][i];

  const workers = [6, 8, 10, 12, 9][i];
  const days = [10, 15, 12, 14, 20][i];
  const faster = [5, 10, 8, 7, 12][i];
  const needed = (workers * days) / faster;

  return [
    { category: "TIU", subtopic: "Deret Angka", text: `${series.slice(0, 6).join(", ")}, ... Bilangan berikutnya adalah ...`,
      options: numeric(series[6], 1), explanation: `Polanya bergantian ditambah ${up} dan dikurangi ${down}. Jadi ${series[5]} - ${down} = ${series[6]}.` },
    { category: "TIU", subtopic: "Aritmetika", text: `Dari ${applicants} pelamar, ${pct}% lolos seleksi berkas. Banyak pelamar yang tidak lolos adalah ...`,
      options: numeric(failed, 10, " orang"), explanation: `Yang tidak lolos ${100 - pct}% x ${applicants} = ${failed} orang.` },
    { category: "TIU", subtopic: "Aritmetika", text: `Sebuah mobil dinas melaju tetap ${speed} km/jam selama ${minutes} menit. Jarak yang ditempuh adalah ...`,
      options: numeric(distance, 5, " km"), explanation: `${speed} x ${minutes}/60 = ${distance} km.` },
    { category: "TIU", subtopic: "Perbandingan", text: `Perbandingan pegawai laki-laki dan perempuan di sebuah kantor ${a} : ${b}. Jika seluruhnya ${(a + b) * part} orang, jumlah pegawai perempuan adalah ...`,
      options: numeric(b * part, 3, " orang"), explanation: `Satu bagian ${(a + b) * part} : ${a + b} = ${part}. Pegawai perempuan ${b} x ${part} = ${b * part} orang.` },
    { category: "TIU", subtopic: "Perbandingan", text: `${workers} petugas menata arsip dalam ${days} hari. Agar selesai dalam ${faster} hari dengan kecepatan sama, petugas yang dibutuhkan adalah ...`,
      options: numeric(needed, 1, " orang"), explanation: `Perbandingan berbalik nilai: ${workers} x ${days} : ${faster} = ${needed} orang.` },
  ];
});

const units = ["kantor kecamatan", "puskesmas", "dinas kependudukan", "perpustakaan daerah", "kantor pertanahan"];

const situations: { subtopic: string; text: (unit: string) => string; options: Options; explanation: string }[] = [
  { subtopic: "Pelayanan Publik", text: (u) => `Antrean di ${u} tempat Anda bertugas memanjang karena satu petugas tidak masuk. Anda ...`,
    options: ["Mengatur ulang pembagian loket bersama rekan dan memberi tahu pengunjung perkiraan waktunya", "Membantu loket yang kosong setelah antrean Anda selesai", "Melaporkan keadaan kepada pimpinan dan menunggu arahan", "Melayani antrean sendiri seperti biasa", "Meminta sebagian pengunjung datang di hari lain"],
    explanation: "Opsi terbaik mengatasi masalah bersama tim dan memberi kepastian kepada pengunjung." },
  { subtopic: "TIK", text: (u) => `Sistem daring di ${u} mendadak tidak bisa diakses saat jam sibuk. Anda ...`,
    options: ["Menjalankan pencatatan cadangan, melapor ke tim teknis, dan mengabari pengunjung", "Melapor ke tim teknis lalu membantu pengunjung yang tidak butuh sistem", "Mencoba memuat ulang sistem sampai berhasil", "Menunggu sistem pulih sambil merapikan berkas", "Menutup layanan sampai ada pemberitahuan"],
    explanation: "Layanan tetap berjalan, masalah dilaporkan, dan pengunjung mendapat informasi." },
  { subtopic: "Profesionalisme", text: (u) => `Atasan di ${u} meminta Anda mengerjakan tugas yang belum pernah Anda tangani. Anda ...`,
    options: ["Menerimanya, mempelajari caranya, dan menyepakati waktu untuk melaporkan kemajuan", "Menerimanya dan meminta bimbingan rekan yang berpengalaman", "Menerimanya dengan syarat tenggatnya longgar", "Menyarankan rekan lain yang lebih paham", "Menolaknya karena di luar kebiasaan Anda"],
    explanation: "Kemauan belajar yang disertai rencana dan pelaporan menunjukkan profesionalisme tertinggi." },
  { subtopic: "Jejaring Kerja", text: (u) => `Komunitas warga mengajak ${u} mengadakan kegiatan bersama, tetapi anggarannya terbatas. Anda ...`,
    options: ["Menyusun kegiatan sederhana bersama komunitas dan membagi peran sesuai kemampuan", "Mencari mitra lain yang bisa membantu pendanaan", "Meneruskan ajakan itu kepada pimpinan", "Menunda sampai anggaran tersedia", "Menolak karena tidak ada dalam rencana kerja"],
    explanation: "Kolaborasi tetap berjalan dengan menyesuaikan bentuk kegiatan dan berbagi peran." },
  { subtopic: "Sosial Budaya", text: (u) => `Dua rekan di ${u} berselisih karena perbedaan kebiasaan daerah masing-masing. Anda ...`,
    options: ["Mengajak keduanya berbicara dan mencari cara kerja yang saling menghargai", "Menjelaskan kebiasaan masing-masing kepada pihak lain", "Meminta pimpinan menengahi", "Membiarkan mereka menyelesaikan sendiri", "Mendukung rekan yang sedaerah dengan Anda"],
    explanation: "Memfasilitasi dialog yang setara menjaga kerukunan dan kerja tim." },
  { subtopic: "Anti Radikalisme", text: (u) => `Seorang rekan di ${u} menolak melayani warga yang berbeda keyakinan. Anda ...`,
    options: ["Memastikan warga itu dilayani, menegur rekan dengan santun, dan melapor bila terulang", "Melayani warga itu sendiri lalu berbicara dengan rekan", "Melaporkan rekan itu kepada pimpinan", "Meminta warga pindah ke loket lain", "Diam karena itu urusan pribadi rekan"],
    explanation: "Hak warga dipenuhi lebih dulu, kemudian sikap diskriminatif ditangani secara tepat." },
  { subtopic: "Profesionalisme", text: (u) => `Pulang kerja dari ${u}, Anda teringat ada data pemohon yang tertinggal terbuka di meja. Anda ...`,
    options: ["Segera kembali atau meminta petugas jaga mengamankannya, lalu memastikan sudah tersimpan", "Menelepon rekan yang masih di kantor untuk merapikannya", "Datang lebih pagi esok hari untuk menyimpannya", "Berharap petugas kebersihan merapikannya", "Membiarkannya karena kantor sudah dikunci"],
    explanation: "Data pribadi warga harus segera diamankan dan hasilnya dipastikan." },
];

const tkp: RawQuestion[] = units.flatMap((unit) =>
  situations.map((s): RawQuestion => ({
    category: "TKP", subtopic: s.subtopic, text: s.text(unit), options: s.options, explanation: s.explanation,
  })),
);

function build(raw: RawQuestion, index: number): Question {
  const id = `${raw.category.toLowerCase()}-${index + 1}`;
  const scored = raw.options.map((text, i) => ({
    text,
    points: raw.category === "TKP" ? examConfig.tkpMaxPoint - i : i === 0 ? examConfig.correctPoint : 0,
  }));
  const options = shuffle(scored, id);
  return {
    id,
    category: raw.category,
    subtopic: raw.subtopic,
    text: raw.text,
    options,
    answer: options.findIndex((o) => o.points === examConfig.correctPoint),
    explanation: raw.explanation,
  };
}

const allRaw = [...manualQuestions, ...twk, ...tiu, ...tkp];

/** 110 soal, urut TWK, TIU, TKP. */
export const questions: Question[] = CATEGORIES.flatMap((category) =>
  allRaw
    .filter((q) => q.category === category)
    .slice(0, examConfig.categories[category].count)
    .map(build),
);

/** Demo memakai satu bank soal; tiap tryout mengacak urutannya di dalam kategori. */
export function getExamQuestions(tryoutId: string): Question[] {
  if (tryoutId === "skd-2026-1") return questions;
  return CATEGORIES.flatMap((c) => shuffle(questions.filter((q) => q.category === c), `${tryoutId}-${c}`));
}
