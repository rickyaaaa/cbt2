import type { Metadata } from "next";
import { PassingGradeCalculator } from "@/components/features/calculator";
import { PageTitle } from "@/components/shell/page-title";

export const metadata: Metadata = { title: "Kalkulator Passing Grade" };

export default function KalkulatorPage() {
  return (
    <>
      <PageTitle title="Kalkulator Passing Grade" text="Geser nilainya untuk melihat apakah targetmu sudah aman." back="/" />
      <PassingGradeCalculator />
    </>
  );
}
