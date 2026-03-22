"use client";

import { DollarSign } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function TotalEarnings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-content-center rounded-sm bg-muted">
              <DollarSign className="size-5" />
            </span>
            Total Earnings
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-0.5">
          <p className="font-medium text-xl tabular-nums">$1,538.00</p>
          <p className="text-muted-foreground text-xs">+12.4% vs last quarter</p>
        </div>
      </CardContent>
    </Card>
  );
}
