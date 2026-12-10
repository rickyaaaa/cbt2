import type { Category } from "@/config/exam";

/** Opsi pertama selalu jawaban terbaik. Untuk TKP urutannya bobot 5, 4, 3, 2, 1. */
export interface RawQuestion {
  category: Category;
  subtopic: string;
  text: string;
  options: [string, string, string, string, string];
  explanation: string;
}

export const manualQuestions: RawQuestion[] = [
  // TWK
  { category: "TWK", subtopic: "Pancasila", text: "Warga sebuah RT berbeda pendapat soal jadwal ronda. Ketua RT mengumpulkan semua warga, mendengar alasan tiap pihak, lalu menyusun jadwal yang disepakati bersama. Tindakan itu paling mencerminkan sila ...",
    options: ["Keempat", "Pertama", "Kedua", "Ketiga", "Kelima"], explanation: "Mengambil keputusan lewat musyawarah untuk mencapai kesepakatan adalah pengamalan sila keempat." },
  { category: "TWK", subtopic: "UUD 1945", text: "Seorang presiden telah menyelesaikan satu masa jabatan penuh dan terpilih kembali. Menurut Pasal 7 UUD 1945, setelah masa jabatan kedua berakhir ia ...",
    options: ["tidak dapat dipilih lagi untuk jabatan yang sama", "dapat dipilih lagi setelah jeda lima tahun", "dapat dipilih lagi dengan izin MPR", "dapat diperpanjang dua tahun oleh DPR", "dapat dipilih lagi bila tidak ada calon lain"], explanation: "Pasal 7 membatasi jabatan presiden lima tahun dan hanya dapat dipilih kembali untuk satu kali masa jabatan." },
  { category: "TWK", subtopic: "UUD 1945", text: "Menurut UUD 1945 hasil amandemen, kedaulatan berada di tangan ...",
    options: ["rakyat dan dilaksanakan menurut undang-undang dasar", "MPR sebagai lembaga tertinggi negara", "presiden sebagai kepala negara", "DPR sebagai wakil rakyat", "partai politik peserta pemilu"], explanation: "Pasal 1 ayat (2) menempatkan kedaulatan di tangan rakyat, dan pelaksanaannya mengikuti undang-undang dasar." },
  { category: "TWK", subtopic: "Bhinneka Tunggal Ika", text: "Semboyan Bhinneka Tunggal Ika berasal dari kakawin Sutasoma yang digubah oleh ...",
    options: ["Mpu Tantular", "Mpu Prapanca", "Mpu Sedah", "Mpu Panuluh", "Mpu Kanwa"], explanation: "Kakawin Sutasoma digubah Mpu Tantular pada masa Majapahit. Mpu Prapanca dikenal lewat Nagarakretagama." },
  { category: "TWK", subtopic: "Sejarah Kebangsaan", text: "Tokoh yang memimpin sidang BPUPKI sebagai ketua adalah ...",
    options: ["Radjiman Wedyodiningrat", "Soekarno", "Mohammad Hatta", "Soepomo", "Achmad Soebardjo"], explanation: "BPUPKI diketuai Radjiman Wedyodiningrat. Soekarno kemudian mengetuai PPKI." },
  { category: "TWK", subtopic: "UUD 1945", text: "Sekelompok nelayan mendirikan koperasi agar hasil tangkapan dijual bersama dan keuntungannya dibagi adil. Semangat ini paling sesuai dengan UUD 1945 ...",
    options: ["Pasal 33", "Pasal 29", "Pasal 30", "Pasal 35", "Pasal 24"], explanation: "Pasal 33 ayat (1) mengatur perekonomian sebagai usaha bersama berdasar asas kekeluargaan." },
  { category: "TWK", subtopic: "Sejarah Kebangsaan", text: "Ikrar satu tanah air, satu bangsa, dan menjunjung bahasa persatuan lahir dari peristiwa ...",
    options: ["Kongres Pemuda II tahun 1928", "Kongres Pemuda I tahun 1926", "berdirinya Budi Utomo tahun 1908", "Proklamasi tahun 1945", "Konferensi Meja Bundar tahun 1949"], explanation: "Sumpah Pemuda dihasilkan Kongres Pemuda II pada 28 Oktober 1928." },
  { category: "TWK", subtopic: "Bela Negara", text: "Contoh sikap bela negara yang paling tepat dilakukan seorang pelajar dalam keseharian adalah ...",
    options: ["memeriksa kebenaran berita sebelum membagikannya", "menolak semua produk dari luar negeri", "menghindari teman yang berbeda daerah", "menunggu panggilan wajib militer", "mengikuti semua tren yang sedang ramai"], explanation: "Bela negara tidak selalu berarti angkat senjata. Mencegah hoaks ikut menjaga persatuan masyarakat." },
  { category: "TWK", subtopic: "Bahasa Indonesia", text: "Kata yang penulisannya baku adalah ...",
    options: ["analisis", "apotik", "ijin", "praktek", "resiko"], explanation: "Bentuk baku lainnya: apotek, izin, praktik, dan risiko." },
  { category: "TWK", subtopic: "Bahasa Indonesia", text: "Kalimat yang paling efektif adalah ...",
    options: ["Para peserta memasuki ruang ujian pukul tujuh.", "Para peserta-peserta memasuki ruang ujian pukul tujuh.", "Bagi para peserta memasuki ruang ujian pukul tujuh.", "Peserta masuk ke dalam ruang ujian pada jam pukul tujuh.", "Para peserta adalah merupakan memasuki ruang ujian."], explanation: "Kalimat efektif punya subjek dan predikat yang jelas tanpa pengulangan makna." },
  { category: "TWK", subtopic: "Lembaga Negara", text: "Warga yang menilai suatu undang-undang bertentangan dengan UUD 1945 dapat mengajukan pengujian ke ...",
    options: ["Mahkamah Konstitusi", "Mahkamah Agung", "Komisi Yudisial", "Dewan Perwakilan Rakyat", "Badan Pemeriksa Keuangan"], explanation: "Pengujian undang-undang terhadap UUD adalah wewenang MK. MA menguji peraturan di bawah undang-undang." },
  { category: "TWK", subtopic: "NKRI", text: "Pemerintah kabupaten mengembangkan wisata desa sesuai potensi wilayahnya. Dalam bingkai NKRI, kewenangan itu merupakan wujud ...",
    options: ["otonomi daerah", "negara federal", "pemisahan kekuasaan", "hak prerogatif presiden", "kedaulatan daerah"], explanation: "Otonomi daerah memberi daerah wewenang mengurus urusannya sendiri tanpa lepas dari negara kesatuan." },

  // TIU
  { category: "TIU", subtopic: "Deret Angka", text: "3, 7, 15, 31, 63, ... Bilangan berikutnya adalah ...",
    options: ["127", "125", "126", "124", "95"], explanation: "Setiap suku dikali 2 lalu ditambah 1: 63 x 2 + 1 = 127." },
  { category: "TIU", subtopic: "Deret Angka", text: "2, 5, 10, 17, 26, ... Bilangan berikutnya adalah ...",
    options: ["37", "35", "36", "39", "41"], explanation: "Selisihnya 3, 5, 7, 9, lalu 11. Jadi 26 + 11 = 37." },
  { category: "TIU", subtopic: "Silogisme", text: "Semua peserta ujian membawa kartu identitas. Rahma adalah peserta ujian. Kesimpulan yang tepat adalah ...",
    options: ["Rahma membawa kartu identitas", "Rahma tidak membawa kartu identitas", "Semua yang membawa kartu identitas adalah peserta", "Sebagian peserta tidak membawa kartu identitas", "Rahma mungkin bukan peserta"], explanation: "Yang berlaku untuk semua peserta juga berlaku untuk Rahma." },
  { category: "TIU", subtopic: "Silogisme", text: "Jika hujan turun, lapangan basah. Pagi ini lapangan tidak basah. Kesimpulan yang tepat adalah ...",
    options: ["hujan tidak turun", "hujan turun sebentar", "lapangan baru dikeringkan", "hujan turun di tempat lain", "tidak dapat disimpulkan"], explanation: "Ini modus tollens: jika P maka Q, bukan Q, maka bukan P." },
  { category: "TIU", subtopic: "Analogi", text: "DOKTER : RUMAH SAKIT = GURU : ...",
    options: ["SEKOLAH", "MURID", "BUKU", "PELAJARAN", "IJAZAH"], explanation: "Hubungannya adalah profesi dan tempat bekerja." },
  { category: "TIU", subtopic: "Aritmetika", text: "Andi menyelesaikan arsip dalam 6 hari, Beni dalam 12 hari. Jika bekerja bersama dengan kecepatan tetap, arsip selesai dalam ...",
    options: ["4 hari", "3 hari", "5 hari", "8 hari", "9 hari"], explanation: "1/6 + 1/12 = 3/12 = 1/4 pekerjaan per hari, jadi selesai dalam 4 hari." },
  { category: "TIU", subtopic: "Aritmetika", text: "Tas seharga Rp250.000 didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama. Harga akhirnya ...",
    options: ["Rp180.000", "Rp175.000", "Rp185.000", "Rp200.000", "Rp190.000"], explanation: "250.000 x 0,8 = 200.000, kemudian 200.000 x 0,9 = 180.000." },
  { category: "TIU", subtopic: "Aritmetika", text: "Rata-rata nilai lima peserta adalah 78. Setelah satu peserta bergabung, rata-ratanya menjadi 80. Nilai peserta keenam adalah ...",
    options: ["90", "82", "85", "88", "92"], explanation: "6 x 80 - 5 x 78 = 480 - 390 = 90." },
  { category: "TIU", subtopic: "Aritmetika", text: "Sebuah bus menempuh 150 km dalam 2,5 jam. Kecepatan rata-ratanya adalah ...",
    options: ["60 km/jam", "55 km/jam", "65 km/jam", "70 km/jam", "75 km/jam"], explanation: "150 : 2,5 = 60 km/jam." },
  { category: "TIU", subtopic: "Perbandingan", text: "Perbandingan umur Sari dan ibunya 3 : 5, dan jumlah umur mereka 80 tahun. Umur ibu Sari adalah ...",
    options: ["50 tahun", "45 tahun", "48 tahun", "55 tahun", "30 tahun"], explanation: "Total 8 bagian, satu bagian 10 tahun. Umur ibu 5 x 10 = 50 tahun." },

  // TKP
  { category: "TKP", subtopic: "Pelayanan Publik", text: "Lima menit sebelum loket tutup, seorang lansia datang dengan berkas yang belum lengkap. Sikap Anda ...",
    options: ["Memeriksa berkasnya, membantu yang bisa diurus hari itu, dan mencatat kekurangan dengan jelas", "Menjelaskan kekurangan berkas dan memintanya datang lagi besok pagi", "Mengarahkannya ke rekan yang masih punya waktu", "Memintanya membaca papan persyaratan di depan", "Menutup loket karena jam layanan hampir habis"], explanation: "Nilai tertinggi diberikan pada tindakan yang langsung membantu sekaligus memberi kepastian langkah berikutnya." },
  { category: "TKP", subtopic: "Profesionalisme", text: "Anda menemukan kesalahan angka pada laporan yang sudah Anda kirim ke pimpinan. Anda akan ...",
    options: ["Segera memberi tahu pimpinan dan mengirim perbaikan beserta penjelasannya", "Memperbaiki laporan lalu mengirim ulang tanpa penjelasan", "Menanyakan pendapat rekan sebelum bertindak", "Menunggu pimpinan menemukan dan menanyakannya", "Membiarkannya karena selisihnya kecil"], explanation: "Mengakui kesalahan secara terbuka dan memperbaikinya menunjukkan integritas dan tanggung jawab." },
  { category: "TKP", subtopic: "Jejaring Kerja", text: "Tim Anda harus bekerja dengan unit lain yang cara kerjanya sangat berbeda. Langkah pertama Anda ...",
    options: ["Mengajak unit itu menyepakati tujuan, pembagian tugas, dan cara komunikasi", "Mempelajari cara kerja mereka lalu menyesuaikan diri", "Meminta pimpinan menentukan cara kerja yang dipakai", "Bekerja seperti biasa dan menggabungkan hasil di akhir", "Meminta mereka mengikuti cara kerja tim Anda"], explanation: "Menyamakan tujuan dan cara kerja sejak awal membuat kerja sama lebih kuat daripada penyesuaian sepihak." },
  { category: "TKP", subtopic: "Sosial Budaya", text: "Anda baru dipindahkan ke daerah yang adatnya belum Anda kenal. Anda akan ...",
    options: ["Belajar adat setempat dan ikut kegiatan warga sambil tetap menjalankan tugas", "Bertanya kepada rekan tentang hal yang perlu dihindari", "Mengamati dulu dari jauh sampai merasa terbiasa", "Bergaul terutama dengan sesama pendatang", "Fokus bekerja saja karena penugasan hanya sementara"], explanation: "Nilai tertinggi diberikan pada sikap aktif belajar dan membaur dengan masyarakat." },
  { category: "TKP", subtopic: "TIK", text: "Kantor mengganti pencatatan manual dengan aplikasi baru. Beberapa rekan senior kesulitan memakainya. Anda ...",
    options: ["Mempelajari aplikasinya dan menawarkan pendampingan singkat bagi rekan", "Membuat catatan langkah pemakaian untuk diri sendiri dan membagikannya bila diminta", "Menyarankan rekan mengikuti pelatihan resmi", "Mengerjakan bagian sendiri dan membiarkan rekan belajar", "Mengusulkan kembali ke pencatatan manual"], explanation: "Jawaban terbaik menggabungkan kemauan belajar teknologi dengan inisiatif membantu orang lain." },
  { category: "TKP", subtopic: "Anti Radikalisme", text: "Di grup percakapan warga, seseorang membagikan ajakan membenci kelompok tertentu. Anda ...",
    options: ["Mengingatkan dengan santun, meluruskan informasinya, dan melapor ke pengurus bila berlanjut", "Menghubungi pengirim secara pribadi dan memintanya menghapus pesan", "Melapor ke admin grup tanpa berkomentar", "Mengabaikan pesan itu", "Keluar dari grup tanpa berkata apa pun"], explanation: "Tindakan terbaik mencegah penyebaran kebencian secara aktif, santun, dan melalui jalur yang tepat." },
  { category: "TKP", subtopic: "Profesionalisme", text: "Anda mendapat tiga tugas dengan tenggat berdekatan. Anda akan ...",
    options: ["Menyusun prioritas berdasarkan dampak dan tenggat, lalu mengabari pimpinan soal rencananya", "Mengerjakan yang tenggatnya paling dekat lebih dulu", "Mengerjakan yang paling mudah agar cepat berkurang", "Meminta tambahan waktu untuk semua tugas", "Mengerjakan semuanya sekaligus tanpa rencana"], explanation: "Prioritas yang jelas dan dikomunikasikan membantu pimpinan ikut mengantisipasi risiko." },
  { category: "TKP", subtopic: "Pelayanan Publik", text: "Seorang warga marah karena permohonannya terlambat diproses. Anda ...",
    options: ["Mendengarkan, meminta maaf, mengecek statusnya, dan memberi kepastian waktu selesai", "Menjelaskan penyebab keterlambatan dengan tenang", "Mempersilakan warga mengisi formulir pengaduan", "Memanggil atasan untuk menanganinya", "Meminta warga pulang sampai lebih tenang"], explanation: "Empati yang disertai kepastian penyelesaian bernilai lebih tinggi daripada penjelasan saja." },
  { category: "TKP", subtopic: "Profesionalisme", text: "Seorang kenalan menawarkan hadiah agar berkasnya didahulukan. Anda ...",
    options: ["Menolak dengan sopan, menjelaskan aturan antrean, dan melaporkannya sesuai prosedur", "Menolak hadiah dan memproses berkas sesuai antrean", "Menolak, lalu meminta rekan lain menangani berkasnya", "Menolak hadiah tetapi mendahulukan berkasnya", "Menerima karena nilainya tidak besar"], explanation: "Menolak gratifikasi, menjaga keadilan antrean, dan melapor adalah respons yang paling utuh." },
  { category: "TKP", subtopic: "Jejaring Kerja", text: "Dalam rapat, usulan Anda ditolak dan usulan rekan yang dipilih. Anda ...",
    options: ["Mendukung keputusan dan menyumbang ide agar pelaksanaannya berhasil", "Menerima keputusan dan mengerjakan bagian Anda", "Menanyakan alasan penolakan seusai rapat", "Mengerjakan seperlunya saja", "Tetap menjalankan usulan Anda sendiri"], explanation: "Nilai tertinggi menunjukkan komitmen pada keputusan bersama dan kontribusi aktif." },
];
