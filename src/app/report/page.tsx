import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { redirect } from 'next/navigation';

interface ReportPageProps {
  searchParams: {
    walletAddress?: string;
  };
}

const mockReport = {
  transactionHash:
    'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2',
  riskScore: 78,
  keyObservations: 'Interaction with a known high-risk exchange.',
  timestamp: new Date().toISOString(),
};

const getRiskVariant = (
  score: number
): 'default' | 'secondary' | 'destructive' => {
  if (score < 40) return 'default';
  if (score < 70) return 'secondary';
  return 'destructive';
};
const getRiskLabel = (score: number) => {
  if (score < 40) return 'Low Risk';
  if (score < 70) return 'Medium Risk';
  return 'High Risk';
};

export default function ReportPage({ searchParams }: ReportPageProps) {
  const { walletAddress } = searchParams;
  if (!walletAddress) {
    redirect('/');
  }

  return (
    <main className="flex-1 overflow-auto p-4 md:p-8">
      <div className="w-full max-w-3xl mx-auto space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            On-Chain Compliance Report
          </h1>
          <p className="text-muted-foreground break-all">
            Wallet: {walletAddress}
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
            <CardDescription>
              A detailed summary of the on-chain transaction analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Transaction Hash (TX Hash)
              </h3>
              <p className="break-all font-mono text-sm bg-muted p-2 rounded-md">
                {mockReport.transactionHash}
              </p>
            </div>

            <Separator />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Risk Level
                </h3>
                <Badge variant={getRiskVariant(mockReport.riskScore)}>
                  {getRiskLabel(mockReport.riskScore)}
                </Badge>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Risk Score
                </h3>
                <p className="font-semibold">{mockReport.riskScore} / 100</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Timestamp
                </h3>
                <p>{new Date(mockReport.timestamp).toLocaleString()}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Key Observations
              </h3>
              <p>{mockReport.keyObservations}</p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4 justify-center sm:flex-row">
          <Button asChild>
            <a
              href={`https://cardanoscan.io/transaction/${mockReport.transactionHash}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Cardano Explorer
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href={`/analysis?walletAddress=${walletAddress}`}>
              Back to Analysis
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
