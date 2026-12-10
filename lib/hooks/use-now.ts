"use client";

import { useEffect, useState } from "react";

/** Waktu sekarang, diperbarui tiap detik. Null sampai komponen ter-mount. */
export function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
