"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartData = [
  { month: "Oct", streams: 12400, royalties: 48 },
  { month: "Nov", streams: 18200, royalties: 71 },
  { month: "Dec", streams: 24800, royalties: 96 },
  { month: "Jan", streams: 19600, royalties: 76 },
  { month: "Feb", streams: 31200, royalties: 122 },
  { month: "Mar", streams: 42800, royalties: 167 },
];

const chartConfig = {
  royalties: {
    label: "Royalties",
    color: "var(--chart-1)",
  },
  streams: {
    label: "Streams",
    color: "var(--chart-2)",
  },
} as ChartConfig;

export function EarningsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Earnings Chart</CardTitle>
        <CardDescription>Royalties and streams over the last 6 months.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer className="max-h-72 w-full" config={chartConfig}>
          <AreaChart
            margin={{ left: -25, right: 0, top: 10, bottom: 0 }}
            accessibilityLayer
            data={chartData}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis axisLine={false} tickLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="royalties"
              type="monotone"
              fill="var(--chart-1)"
              stroke="var(--chart-1)"
              fillOpacity={0.4}
            />
            <Area
              dataKey="streams"
              type="monotone"
              fill="var(--chart-2)"
              stroke="var(--chart-2)"
              fillOpacity={0.4}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
