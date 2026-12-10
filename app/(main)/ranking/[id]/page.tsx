import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RankingTable } from "@/components/result/ranking-table";
import { PageTitle } from "@/components/shell/page-title";
import { getTryout, tryouts } from "@/lib/mock/tryouts";

export const metadata: Metadata = { title: "Ranking" };
export const dynamicParams = false;
export const generateStaticParams = () => tryouts.map(({ id }) => ({ id }));

export default async function RankingPage({ params }: { params: Promise<{ id: string }> }) {
  const tryout = getTryout((await params).id);
  if (!tryout) notFound();
  return (
    <>
      <PageTitle title="Ranking" text={tryout.name} back={`/tryout/${tryout.id}`} />
      <RankingTable tryoutId={tryout.id} />
    </>
  );
}
