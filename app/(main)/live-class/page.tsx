import type { Metadata } from "next";
import { LiveSchedule } from "@/components/features/live-schedule";
import { PageTitle } from "@/components/shell/page-title";

export const metadata: Metadata = { title: "Live Class" };

export default function LiveClassPage() {
  return (
    <>
      <PageTitle title="Live Class" text="Dua sesi setiap malam, 19.00 sampai 21.00 WIB." back="/" />
      <LiveSchedule />
    </>
  );
}
