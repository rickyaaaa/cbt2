import type { Metadata } from "next";
import { PageTitle } from "@/components/shell/page-title";
import { TryoutList } from "@/components/tryout/tryout-list";

export const metadata: Metadata = { title: "Tryout" };

export default function TryoutPage() {
  return (
    <>
      <PageTitle title="Tryout" back="/" />
      <TryoutList />
    </>
  );
}
