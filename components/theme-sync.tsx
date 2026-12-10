"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store/app-store";

export function ThemeSync() {
  const theme = useAppStore((s) => s.theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return null;
}
