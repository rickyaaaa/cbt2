"use client";

import { useAppStore, useHydrated } from "@/lib/store/app-store";

/**
 * Struktur berbeda per tema. Sebelum hydration keduanya dirender dan CSS
 * menyembunyikan yang tidak aktif, jadi tidak ada kedipan layout.
 */
export function ThemeSwitch({ classic, modern }: { classic: React.ReactNode; modern: React.ReactNode }) {
  const hydrated = useHydrated();
  const theme = useAppStore((s) => s.theme);
  return (
    <>
      {(!hydrated || theme === "classic") && <div className="contents modern:hidden">{classic}</div>}
      {(!hydrated || theme === "modern") && <div className="contents classic:hidden">{modern}</div>}
    </>
  );
}
