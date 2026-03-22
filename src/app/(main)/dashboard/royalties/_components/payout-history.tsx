"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const payoutHistory = [
  {
    date: "Mar 01",
    amount: "$167.42",
    status: "Paid",
    via: "Labelcaster",
  },
  {
    date: "Feb 01",
    amount: "$122.18",
    status: "Paid",
    via: "Labelcaster",
  },
  {
    date: "Jan 01",
    amount: "$96.40",
    status: "Paid",
    via: "Labelcaster",
  },
];

export function PayoutHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payout History</CardTitle>
        <CardDescription>Recent payouts and transactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Via</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payoutHistory.map((payout, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{payout.date}</TableCell>
                <TableCell>{payout.amount}</TableCell>
                <TableCell className="text-green-600">{payout.status}</TableCell>
                <TableCell className="text-right text-muted-foreground text-sm">
                  {payout.via}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
