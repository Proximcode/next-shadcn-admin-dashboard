"use client";

import { BadgeCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PayoutRate() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-content-center rounded-sm bg-muted">
              <BadgeCheck className="size-5" />
            </span>
            Payout Rate
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-0.5">
          <p className="font-medium text-xl tabular-nums">100%</p>
          <p className="text-muted-foreground text-xs">All earnings paid out</p>
        </div>
      </CardContent>
    </Card>
  );
}
