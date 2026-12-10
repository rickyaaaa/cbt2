import type { Metadata } from "next";
import { FormationTable } from "@/components/features/formation-table";
import { PageTitle } from "@/components/shell/page-title";

export const metadata: Metadata = { title: "Formasi CPNS" };

export default function FormasiPage() {
  return (
    <>
      <PageTitle title="Formasi CPNS" text="Saring berdasarkan instansi, pendidikan, dan lokasi." back="/" />
      <FormationTable />
    </>
  );
}
