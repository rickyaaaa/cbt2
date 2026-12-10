"use client";

import { CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { examConfig } from "@/config/exam";

export interface ScorePoint {
  id: string;
  date: string;
  name: string;
  total: number;
}

function ScoreTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload?: ScorePoint }[] }) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="rounded-[10px] border bg-card px-3 py-2 text-xs shadow-lg">
      <p className="text-sm font-extrabold">{point.total}</p>
      <p>{point.name}</p>
      <p className="text-muted-foreground">{point.date}</p>
    </div>
  );
}

const tick = { fill: "var(--muted-foreground)", fontSize: 12 };

/** Urutan data: terlama ke terbaru. */
export function ScoreChart({ data }: { data: ScorePoint[] }) {
  const last = data.length - 1;
  return (
    <figure>
      <figcaption className="text-sm font-bold">
        Skor total per tryout <span className="font-normal text-muted-foreground">(maks {examConfig.maxScore})</span>
      </figcaption>
      <div className="mt-3 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 20, bottom: 0, left: -16 }} accessibilityLayer>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="id" tickFormatter={(id: string) => data.find((d) => d.id === id)?.date.replace(/ \d{4}$/, "") ?? ""}
              tick={tick} tickLine={false} axisLine={{ stroke: "var(--border)" }} padding={{ left: 12, right: 12 }} />
            <YAxis domain={[0, examConfig.maxScore]} ticks={[0, 200, 400, examConfig.maxScore]} tick={tick} tickLine={false} axisLine={false} />
            <Tooltip content={<ScoreTooltip />} cursor={{ stroke: "var(--muted-foreground)", strokeWidth: 1 }} />
            <Line type="linear" dataKey="total" stroke="var(--primary)" strokeWidth={2} isAnimationActive={false}
              dot={{ r: 4, fill: "var(--primary)", stroke: "var(--card)", strokeWidth: 2 }}
              activeDot={{ r: 6, fill: "var(--primary)", stroke: "var(--card)", strokeWidth: 2 }}>
              <LabelList
                dataKey="total"
                content={({ x, y, value, index }) =>
                  index === last ? (
                    <text x={Number(x)} y={Number(y) - 10} textAnchor="middle" fill="var(--foreground)" fontSize={13} fontWeight={800}>{value}</text>
                  ) : null
                }
              />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
