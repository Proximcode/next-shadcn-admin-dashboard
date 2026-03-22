import { BarChart3, Disc3, DollarSign, Star } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    label: "Total Releases",
    value: "7",
    subtext: "5 live · 2 upcoming",
    icon: Disc3,
  },
  {
    label: "Total Streams",
    value: "394,400",
    subtext: "+31.2% this quarter",
    icon: BarChart3,
  },
  {
    label: "Total Revenue",
    value: "$1,538.00",
    subtext: "Across all releases",
    icon: DollarSign,
  },
  {
    label: "Top Artist",
    value: "Draylean",
    subtext: "3 releases · 295,800 streams",
    icon: Star,
  },
];

export function ReleaseStats() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <Icon className="text-muted-foreground size-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-tight">{stat.value}</div>
              <p className="text-muted-foreground text-xs">{stat.subtext}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
