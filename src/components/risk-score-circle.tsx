interface RiskScoreCircleProps {
  score: number;
}

export default function RiskScoreCircle({ score }: RiskScoreCircleProps) {
  const getRiskColor = (score: number) => {
    if (score < 40) return 'hsl(var(--primary))'; // Green for low risk
    if (score < 70) return 'hsl(var(--chart-4))'; // Yellow for medium risk
    return 'hsl(var(--destructive))'; // Red for high risk
  };

  const color = getRiskColor(score);

  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div
        className="relative flex items-center justify-center w-48 h-48 rounded-full"
        style={{
          background: `conic-gradient(${color} ${score}%, hsl(var(--muted)) 0deg)`,
        }}
      >
        <div className="relative flex items-center justify-center w-40 h-40 bg-background rounded-full">
          <span className="text-5xl font-bold text-foreground">{score}</span>
        </div>
      </div>
      <p className="mt-4 text-lg font-medium text-muted-foreground">
        Risk Score
      </p>
    </div>
  );
}
