import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TotalEarnings } from "./_components/kpis/total-earnings";
import { PendingBalance } from "./_components/kpis/pending-balance";
import { MonthlyRevenue } from "./_components/kpis/monthly-revenue";
import { PayoutRate } from "./_components/kpis/payout-rate";
import { EarningsChart } from "./_components/earnings-chart";
import { PlatformBreakdown } from "./_components/platform-breakdown";
import { PayoutHistory } from "./_components/payout-history";
import { WithdrawCard } from "./_components/withdraw-card";

export default function RoyaltiesPage() {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-xl font-semibold tracking-tight">Royalties</h1>
        <p className="text-sm text-muted-foreground">Track earnings, payouts, and platform revenue.</p>
      </div>
      <Tabs className="gap-4" defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger disabled value="activity">Activity</TabsTrigger>
          <TabsTrigger disabled value="payouts">Payouts</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <TotalEarnings />
              <PendingBalance />
              <MonthlyRevenue />
              <PayoutRate />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
              <div className="flex flex-col gap-4">
                <EarningsChart />
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <PlatformBreakdown />
                  <PayoutHistory />
                </div>
              </div>
              <WithdrawCard />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
