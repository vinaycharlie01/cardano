import { BrainCircuit } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <div className="space-y-4">
        <div className="flex justify-center">
          <BrainCircuit className="h-16 w-16 animate-pulse text-primary" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Analyzing wallet activity using AI…
        </h1>
        <p className="text-muted-foreground">
          Fetching transactions, detecting patterns, generating risk score
        </p>
        <div className="flex items-center justify-center pt-4">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-dashed border-primary"></div>
        </div>
      </div>
    </div>
  );
}
