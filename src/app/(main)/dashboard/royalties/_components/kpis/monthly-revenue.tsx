"use client";

import { TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MonthlyRevenue() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-content-center rounded-sm bg-muted">
              <TrendingUp className="size-5" />
            </span>
            Monthly Revenue
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-0.5">
          <p className="font-medium text-xl tabular-nums">$167.42</p>
          <p className="text-muted-foreground text-xs">+8.2% vs Feb</p>
        </div>
      </CardContent>
    </Card>
  );
}
