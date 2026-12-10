export const BRAND_NAME = "LolosCAT";

export const site = {
  name: BRAND_NAME,
  tagline: "Latihan CAT yang terasa seperti ujian sungguhan",
  description: `${BRAND_NAME} adalah prototype aplikasi tryout CPNS: simulasi CAT, pembahasan, dan peringkat dalam satu aplikasi.`,
  // Nomor placeholder, ganti dengan nomor admin klien.
  whatsappNumber: "6280000000000",
  whatsappMessage: `Halo Admin ${BRAND_NAME}, saya mau tanya soal paket belajar.`,
  promoDiscountLabel: "PROMO diskon hingga 60%",
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;
