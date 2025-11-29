
import { WalletAddressForm } from '@/components/wallet-address-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Activity,
  ArrowRight,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { Wallet } from 'lucide-react';
import { DashboardClientContent } from '@/components/dashboard-client-content';
import { RiskSources } from '@/components/risk-sources';

export default function Home() {
  return (
    <main className="flex-1 overflow-auto p-4 md:p-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Analyses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">1,250</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  New Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-destructive flex items-center">
                  12
                </p>
              </CardContent>
            </Card>
          </div>

          <RiskSources />

          <div className="grid md:grid-cols-2 gap-8">
            <Card id="analyze-wallet">
              <CardHeader>
                <CardTitle>Wallet Address</CardTitle>
                <CardDescription>Enter an address to analyze</CardDescription>
              </CardHeader>
              <CardContent>
                <WalletAddressForm />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Summary</CardTitle>
                <Button variant="ghost" size="sm">
                  View <Eye className="ml-2 h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Transaction Hash</p>
                <p className="text-2xl font-bold break-all">
                  a1b2c3d4e5f6...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Analysis Report</CardTitle>
                <Button variant="ghost" size="sm">
                  See all results
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20">
                  <ShieldCheck className="h-6 w-6 text-destructive" />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium">Risk Level</p>
                  <p className="text-xs text-muted-foreground">
                    Analysis Complete
                  </p>
                </div>
                <p className="text-lg font-bold">High</p>
              </div>

              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium">Wallet Analysis</p>
                  <p className="text-xs text-muted-foreground">Insights</p>
                </div>
                <p className="text-sm text-muted-foreground">Awaiting</p>
              </div>

              <Button className="w-full justify-between" size="lg">
                Start Analysis <span className="text-xs">(0-100 Scale)</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
          <DashboardClientContent />
        </div>
      </div>
    </main>
  );
}
