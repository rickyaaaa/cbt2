export interface StudyPackage {
  id: string;
  name: string;
  durationDays: number;
  originalPrice: number;
  price: number;
  badges: string[];
  tryoutQuota: number;
  features: string[];
}

const common = ["Latsol TWK, TIU, TKP", "Video materi dan rangkuman"];

export const packages: StudyPackage[] = [
  { id: "tuntas", name: "1 Tahun Program Tuntas", durationDays: 365, originalPrice: 600000, price: 259000, badges: ["Terfavorit", "HOT"], tryoutQuota: 60,
    features: ["40 paket tryout SKD 2026", "20 paket tryout SKD 2025", ...common, "Live class harian, 2 sesi malam", "Bimbingan mentor"] },
  { id: "intensif", name: "6 Bulan Program Intensif", durationDays: 180, originalPrice: 450000, price: 239000, badges: [], tryoutQuota: 40,
    features: ["28 paket tryout SKD 2026", "12 paket tryout SKD 2025", ...common, "Live class harian, 2 sesi malam", "Bimbingan mentor"] },
  { id: "fokus", name: "3 Bulan Program Fokus", durationDays: 90, originalPrice: 300000, price: 189000, badges: [], tryoutQuota: 24,
    features: ["16 paket tryout SKD 2026", "8 paket tryout SKD 2025", ...common, "Live class harian, 2 sesi malam"] },
  { id: "dasar", name: "1 Bulan Program Dasar", durationDays: 30, originalPrice: 250000, price: 129000, badges: [], tryoutQuota: 10,
    features: ["7 paket tryout SKD 2026", "3 paket tryout SKD 2025", ...common] },
];

export const getPackage = (id: string) => packages.find((p) => p.id === id);
export const discountPercent = (p: StudyPackage) => Math.round((1 - p.price / p.originalPrice) * 100);

/** Kode promo demo: potongan dalam persen. */
export const promoCodes: Record<string, number> = { LOLOS10: 10, TEMANBELAJAR: 15 };

export const paymentMethods = [
  { id: "qris", label: "QRIS", group: "QRIS", kind: "qr" },
  { id: "bca", label: "VA BCA", group: "Virtual account", kind: "va" },
  { id: "bni", label: "VA BNI", group: "Virtual account", kind: "va" },
  { id: "bri", label: "VA BRI", group: "Virtual account", kind: "va" },
  { id: "mandiri", label: "VA Mandiri", group: "Virtual account", kind: "va" },
  { id: "gopay", label: "GoPay", group: "E-wallet", kind: "qr" },
  { id: "ovo", label: "OVO", group: "E-wallet", kind: "qr" },
  { id: "dana", label: "DANA", group: "E-wallet", kind: "qr" },
  { id: "shopeepay", label: "ShopeePay", group: "E-wallet", kind: "qr" },
] as const;

export type PaymentMethodId = (typeof paymentMethods)[number]["id"];
export const getMethod = (id: PaymentMethodId) => paymentMethods.find((m) => m.id === id)!;
