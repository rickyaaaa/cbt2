"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formations, type Formation } from "@/lib/mock/learning";
import { formatNumber } from "@/lib/utils";

const filterKeys = ["agency", "education", "location"] as const;
type FilterKey = (typeof filterKeys)[number];
const labels: Record<FilterKey, string> = { agency: "Instansi", education: "Pendidikan", location: "Lokasi" };
const empty: Record<FilterKey, string> = { agency: "", education: "", location: "" };
const valuesOf = (key: FilterKey) => [...new Set(formations.map((f: Formation) => f[key]))].sort();

export function FormationTable() {
  const [filters, setFilters] = useState(empty);
  const rows = formations.filter((f) => filterKeys.every((k) => !filters[k] || f[k] === filters[k]));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {filterKeys.map((k) => (
          <label key={k} className={k === "agency" ? "col-span-2 text-xs font-semibold" : "text-xs font-semibold"}>
            {labels[k]}
            <select value={filters[k]} onChange={(e) => setFilters({ ...filters, [k]: e.target.value })} className="mt-1 h-11 w-full rounded-[12px] border bg-card px-3 text-base font-normal">
              <option value="">Semua</option>
              {valuesOf(k).map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p role="status" className="text-sm text-muted-foreground">{rows.length} jabatan, {formatNumber(rows.reduce((n, r) => n + r.seats, 0))} formasi</p>
      {rows.length === 0 ? (
        <EmptyState icon={SearchX} title="Tidak ada formasi yang cocok" text="Longgarkan salah satu filter.">
          <Button variant="outline" onClick={() => setFilters(empty)}>Hapus filter</Button>
        </EmptyState>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left text-xs"><tr><th className="px-4 py-2">Jabatan</th><th className="px-2 py-2">Syarat</th><th className="px-4 py-2 text-right">Formasi</th></tr></thead>
            <tbody className="divide-y">
              {rows.map((r) => (
                <tr key={`${r.position}-${r.agency}`} className="align-top">
                  <td className="px-4 py-3"><span className="font-bold">{r.position}</span><span className="block text-xs text-muted-foreground">{r.agency}, {r.location}</span></td>
                  <td className="px-2 py-3"><span className="font-semibold">{r.education}</span><span className="block text-xs text-muted-foreground">{r.major}</span></td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums">{formatNumber(r.seats)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <p className="text-xs text-muted-foreground">Data contoh untuk demo, bukan pengumuman formasi resmi.</p>
    </div>
  );
}
