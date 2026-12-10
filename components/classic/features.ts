import {
  BookOpen, Building2, Calculator, FileBadge, Library, MessagesSquare, MonitorPlay,
  Newspaper, Presentation, SquareStack, Target, Trophy, type LucideIcon,
} from "lucide-react";

export interface Feature {
  label: string;
  /** Label untuk sidebar yang sempit. */
  short?: string;
  href: string;
  icon: LucideIcon;
}

export const mainFeatures: Feature[] = [
  { label: "Formasi CPNS", href: "/formasi", icon: Building2 },
  { label: "Sertifikat TOEFL", href: "/toefl", icon: FileBadge },
  { label: "Latsol", href: "/latsol", icon: Presentation },
  { label: "Materi", href: "/materi", icon: BookOpen },
  { label: "Drilling Soal", href: "/drilling", icon: Target },
  { label: "Tryout", href: "/tryout", icon: SquareStack },
  { label: "Live Class", href: "/live-class", icon: MonitorPlay },
];

export const moreFeatures: Feature[] = [
  { label: "Ranking", href: "/ranking/skd-2026-1", icon: Trophy },
  { label: "Bank Soal", href: "/latsol", icon: Library },
  { label: "Kalkulator Passing Grade", short: "Kalkulator Nilai", href: "/kalkulator", icon: Calculator },
  { label: "Info CPNS", href: "/info", icon: Newspaper },
  { label: "Grup Belajar", href: "/grup", icon: MessagesSquare },
];
