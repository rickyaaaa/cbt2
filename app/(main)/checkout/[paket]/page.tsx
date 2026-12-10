import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RequireAuth } from "@/components/auth/require-auth";
import { Checkout } from "@/components/purchase/checkout";
import { Skeleton } from "@/components/ui/skeleton";
import { getPackage, packages } from "@/lib/mock/packages";

export const metadata: Metadata = { title: "Checkout" };
export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ paket: p.id }));

export default async function CheckoutPage({ params }: { params: Promise<{ paket: string }> }) {
  const pkg = getPackage((await params).paket);
  if (!pkg) notFound();
  return (
    <RequireAuth>
      <div className="classic:lg:max-w-2xl">
        <Suspense fallback={<Skeleton className="h-64" />}><Checkout pkg={pkg} /></Suspense>
      </div>
    </RequireAuth>
  );
}
