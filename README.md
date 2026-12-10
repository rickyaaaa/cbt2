# LolosCAT: prototype tryout CPNS

Prototype untuk presentasi. Semua data contoh, tanpa backend. Profil, jawaban, dan transaksi hanya tersimpan di browser (localStorage).

## Menjalankan

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # hasil static export ada di folder out/
npm start            # menyajikan folder out/
npm run check:data   # cek bank soal, skor, dan riwayat contoh
```

Folder `out/` bisa diunggah ke hosting statis mana pun.

## Skenario Demo 5 Menit

Siapkan dulu: Akun > Reset data demo, lalu Keluar. Tema Classic tampil penuh dengan sidebar di laptop; untuk tampilan HP pakai lebar 390px. Tema Modern selalu selebar HP.

1. **Mode tamu (30 detik).** Buka Beranda. Tunjukkan banner, 8 fitur, dan menu Lainnya. Tekan Aktivitas, aplikasi meminta login.
2. **Masuk (30 detik).** Pilih "Masuk dengan Google" untuk akun dengan riwayat. Pilih "Mulai kenalan" kalau ingin menunjukkan onboarding dan akun kosong.
3. **Beli paket (60 detik).** Tryout > SKD 2026 #2 masih terkunci dan mengarah ke Pembelian. Pilih Program Tuntas, pakai kode `LOLOS10`, pilih VA BCA, lalu "Simulasikan Pembayaran Berhasil".
4. **Ujian CAT (90 detik).** Buka lagi SKD 2026 #2, pilih "Mode demo, 5 menit". Jawab dengan klik atau tombol A-E, pindah soal dengan panah kiri dan kanan, tandai ragu-ragu, buka Daftar Soal. Muat ulang halaman: jawaban dan waktu tetap berjalan. Tekan Selesai.
5. **Hasil (60 detik).** Tunjukkan skor per kategori, Pembahasan dengan filter, dan Ranking. Aktivitas menampilkan grafik perkembangan skor.
6. **Dua gaya (30 detik).** Akun > Tampilan, ganti Classic ke Modern.

## Yang sering diubah

| Kebutuhan | File |
|---|---|
| Nama brand, nomor WhatsApp, teks promo | `config/site.ts` |
| Durasi, jumlah soal, passing grade, poin | `config/exam.ts` |
| Warna dan radius dua tema | `app/globals.css`, penjelasan di `DESIGN.md` |
| Paket, harga, kode promo, metode bayar | `lib/mock/packages.ts` |
| Soal | `lib/mock/questions-manual.ts` (manual), `lib/mock/questions.ts` (template) |
| Tryout, formasi, materi, live class | `lib/mock/tryouts.ts`, `lib/mock/learning.ts` |

## Batasan prototype

- Login, pembayaran, video, live class, dan pendaftaran TOEFL hanya simulasi.
- Semua tryout memakai satu bank berisi 110 soal dengan urutan berbeda. 32 soal ditulis manual, sisanya dari template.
- Peserta ranking dan formasi adalah data fiktif.
- Static export butuh URL yang diketahui saat build, jadi tersedia 30 slot hasil tryout per browser. Setelah penuh, slot terlama dipakai ulang.
- Nomor WhatsApp di `config/site.ts` masih placeholder.
- Syarat & Ketentuan dan Kebijakan Privasi masih teks contoh.
