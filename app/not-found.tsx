import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <EmptyState icon={Compass} title="Halaman tidak ditemukan" text="Alamatnya mungkin salah ketik atau sudah dipindahkan.">
        <Button asChild><Link href="/">Ke Beranda</Link></Button>
      </EmptyState>
    </main>
  );
}
