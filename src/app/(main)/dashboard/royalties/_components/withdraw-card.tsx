"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function WithdrawCard() {
  return (
    <Card className="shadow-xs">
      <CardHeader>
        <CardTitle>Withdrawal</CardTitle>
        <CardDescription>Manage your balance and request payouts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">Available Balance</span>
            <span className="font-medium text-lg">$167.42</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">Minimum Withdrawal</span>
            <span className="font-medium text-sm">$10.00</span>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">Next Payout</span>
            <span className="font-medium text-sm">Apr 01, 2025</span>
          </div>
        </div>

        <Separator />

        <Button className="w-full">Request Withdrawal</Button>

        <p className="text-muted-foreground text-xs text-center">
          Processed via Labelcaster within 30 days
        </p>
      </CardContent>
    </Card>
  );
}
