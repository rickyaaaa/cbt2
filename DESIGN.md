# DESIGN.md: token tema LolosCAT

Aplikasi punya dua tema yang bisa ditukar di Akun > Tampilan. Struktur halaman dan alurnya sama;
yang berubah hanya token di bawah. Sumber nilainya ada di `app/globals.css`.

| Token | Classic | Modern | Pakai untuk |
|---|---|---|---|
| `--background` | `#F6F8FB` | `#F3F5F1` | Latar konten |
| `--backdrop` | `#E6EAF0` | `#DFE5DD` | Latar luar container di desktop |
| `--card` | `#FFFFFF` | `#FFFFFF` | Kartu, header, bottom nav |
| `--foreground` | `#16202E` | `#14211D` | Teks utama |
| `--muted-foreground` | `#5A6678` | `#53625B` | Teks sekunder |
| `--primary` | `#1D6FE8` | `#0E6B56` | CTA, item aktif, link |
| `--primary-soft` | `#E8F1FE` | `#E0EFE8` | Latar ikon, chip aktif |
| `--accent` | `#F59E0B` | `#E9B949` | Promo, badge, status ragu-ragu |
| `--border` | `#E3E8EF` | `#D5DDD4` | Garis tepi |
| `--radius` | `14px` | `20px` | Radius kartu |
| `--control-radius` | `10px` | `999px` | Radius tombol |
| `--card-shadow` | tipis | tanpa | Pemisah kartu |

- **Classic**: biru-putih bersih, kartu dengan shadow tipis, font Inter.
- **Modern**: hijau tua di atas latar hangat, kartu bergaris tanpa shadow, tombol pill, font Plus Jakarta Sans.
- Warna status (benar, salah, ragu) tetap bermakna sama di kedua tema dan selalu disertai teks atau ikon.
