import { redirect } from 'next/navigation';
import { detectSuspiciousPatterns } from '@/ai/flows/detect-suspicious-patterns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import RiskScoreCircle from '@/components/risk-score-circle';
import { ListChecks, ShieldAlert } from 'lucide-react';

interface AnalysisPageProps {
  searchParams: {
    walletAddress?: string;
  };
}

async function AnalysisContent({ walletAddress }: { walletAddress: string }) {
  let analysisResult;
  try {
    analysisResult = await detectSuspiciousPatterns({
      walletAddress: walletAddress,
    });
  } catch (error) {
    console.error('AI analysis failed:', error);
    throw new Error('Failed to analyze wallet. Please try again later.');
  }

  if (!analysisResult) {
    throw new Error('Analysis returned no result.');
  }

  const { riskScore, patterns, recommendations } = analysisResult;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Analysis Results
        </h1>
        <p className="text-lg text-muted-foreground break-all">
          For wallet: {walletAddress}
        </p>
      </header>

      <Card>
        <CardContent>
          <RiskScoreCircle score={riskScore} />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <ShieldAlert className="w-8 h-8 text-primary" />
            <div>
              <CardTitle>Patterns Detected</CardTitle>
              <CardDescription>Suspicious activity found</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {patterns.length > 0 ? (
              <ul className="space-y-3 list-disc list-inside">
                {patterns.map((pattern, index) => (
                  <li key={index}>{pattern}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">
                No suspicious patterns detected.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-4">
            <ListChecks className="w-8 h-8 text-primary" />
            <div>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>Suggested actions for you</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {recommendations.length > 0 ? (
              <ul className="space-y-3 list-disc list-inside">
                {recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">
                No recommendations at this time.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Separator />

      <div className="text-center">
        <Button asChild size="lg">
          <Link href={`/report?walletAddress=${walletAddress}`}>
            View On-chain Report
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default async function AnalysisPage({
  searchParams,
}: AnalysisPageProps) {
  const { walletAddress } = searchParams;

  if (!walletAddress) {
    redirect('/');
  }

  return (
    <main className="flex-1 overflow-auto p-4 md:p-8">
      <AnalysisContent walletAddress={walletAddress} />
    </main>
  );
}
