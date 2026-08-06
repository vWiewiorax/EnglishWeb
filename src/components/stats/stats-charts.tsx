"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type DailyPoint = {
  label: string;
  xp: number;
  lessons: number;
  words: number;
  minutes: number;
  score: number | null;
};

const chartConfig = {
  xp: { label: "XP", color: "var(--chart-1)" },
  lessons: { label: "Lekcje", color: "var(--chart-2)" },
  words: { label: "Słówka", color: "var(--chart-3)" },
  minutes: { label: "Minuty", color: "var(--chart-4)" },
  score: { label: "Skuteczność (%)", color: "var(--chart-5)" },
} satisfies ChartConfig;

function ChartCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          {children}
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const axisProps = {
  tickLine: false,
  axisLine: false,
  tickMargin: 8,
  fontSize: 11,
} as const;

export function StatsCharts({ data }: { data: DailyPoint[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartCard title="Zdobyte XP" description="Punkty doświadczenia z ostatnich 30 dni">
        <AreaChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fill-xp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-xp)" stopOpacity={0.6} />
              <stop offset="100%" stopColor="var(--color-xp)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            dataKey="xp"
            type="monotone"
            stroke="var(--color-xp)"
            strokeWidth={2}
            fill="url(#fill-xp)"
          />
        </AreaChart>
      </ChartCard>

      <ChartCard title="Ukończone lekcje" description="Liczba lekcji dziennie">
        <BarChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="lessons" fill="var(--color-lessons)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartCard>

      <ChartCard title="Skuteczność tłumaczeń" description="Średnia ocena końcowa w danym dniu">
        <LineChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} domain={[0, 100]} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line
            dataKey="score"
            type="monotone"
            stroke="var(--color-score)"
            strokeWidth={2}
            dot={false}
            connectNulls
          />
        </LineChart>
      </ChartCard>

      <ChartCard title="Poznane słówka" description="Słówka dodane do słownika">
        <BarChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="words" fill="var(--color-words)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartCard>

      <ChartCard title="Czas nauki" description="Minuty spędzone na tłumaczeniach i powtórkach">
        <AreaChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="fill-minutes" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-minutes)" stopOpacity={0.6} />
              <stop offset="100%" stopColor="var(--color-minutes)" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis {...axisProps} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            dataKey="minutes"
            type="monotone"
            stroke="var(--color-minutes)"
            strokeWidth={2}
            fill="url(#fill-minutes)"
          />
        </AreaChart>
      </ChartCard>
    </div>
  );
}
