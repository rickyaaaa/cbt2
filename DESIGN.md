# DESIGN.md: token tema LolosCAT

Aplikasi punya dua tema yang bisa ditukar di Akun > Tampilan. Alur dan datanya sama.
Token di bawah berbeda, dan Classic punya susunan sendiri untuk navigasi, Beranda, Pembelian, dan
onboarding (`components/classic/`). Sumber nilainya ada di `app/globals.css`.

| Token | Classic | Modern | Pakai untuk |
|---|---|---|---|
| `--background` | `#F9FAFB` | `#F3F5F1` | Latar konten |
| `--backdrop` | `#F9FAFB` | `#DFE5DD` | Latar luar container di desktop |
| `--card` | `#FFFFFF` | `#FFFFFF` | Kartu, header, bottom nav |
| `--foreground` | `#111827` | `#14211D` | Teks utama |
| `--muted-foreground` | `#4B5563` | `#53625B` | Teks sekunder |
| `--primary` | `#4781B0` | `#0E6B56` | CTA, badge |
| `--primary-strong` | `#356692` | `#0A4F40` | Item aktif, link, hover |
| `--primary-deep` | `#2C5378` | `#0A4F40` | Layar onboarding, angka besar, garis ikon |
| `--primary-tint` | `#F4F7FB` | `#E0EFE8` | Latar kartu promo, tag |
| `--primary-soft` | `#E8EEF6` | `#E0EFE8` | Latar ikon, chip aktif |
| `--accent` | `#F59E0B` | `#E9B949` | Promo, badge, status ragu-ragu |
| `--border` | `#E5E7EB` | `#D5DDD4` | Garis tepi |
| `--radius` | `12px` | `20px` | Radius kartu |
| `--control-radius` | `8px` | `999px` | Radius tombol |
| `--card-shadow` | tanpa | tanpa | Pemisah kartu, diganti garis tepi |

- **Classic**: biru baja, kartu bergaris tipis, font Plus Jakarta Sans. Di HP tanpa header; mulai 1024px
  memakai header, sidebar, dan konten selebar 1280px.
- **Modern**: hijau tua di atas latar hangat, kartu bergaris tanpa shadow, tombol pill, font Plus Jakarta Sans.
  Selalu selebar HP (480px).
- Warna status (benar, salah, ragu) tetap bermakna sama di kedua tema dan selalu disertai teks atau ikon.
