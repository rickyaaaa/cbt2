"use client";

import { Button } from "@/components/ui/button";
import { useHydrated } from "@/lib/store/app-store";
import { usePracticeStore } from "@/lib/store/practice-store";

export function ToeflRegister() {
  const hydrated = useHydrated();
  const saved = usePracticeStore((s) => s.toeflRegistered);
  const registered = hydrated && saved;
  const register = usePracticeStore((s) => s.registerToefl);
  return (
    <div>
      <Button size="lg" className="w-full" disabled={registered} onClick={register}>{registered ? "Sudah terdaftar" : "Daftar tes"}</Button>
      <p role="status" className="mt-2 min-h-5 text-center text-sm text-success">{registered && "Pendaftaran contoh tercatat. Tidak ada biaya yang ditagihkan."}</p>
    </div>
  );
}
