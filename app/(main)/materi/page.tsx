import type { Metadata } from "next";
import { ModuleList } from "@/components/features/module-list";
import { PageTitle } from "@/components/shell/page-title";

export const metadata: Metadata = { title: "Materi" };

export default function MateriPage() {
  return (
    <>
      <PageTitle title="Materi" text="Video singkat dan rangkuman untuk tiap topik." back="/" />
      <ModuleList />
    </>
  );
}
