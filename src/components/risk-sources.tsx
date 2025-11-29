'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Lightbulb,
  LineChart,
  Shield,
  AlertTriangle,
  FileText,
  Database,
} from 'lucide-react';

const riskSources = [
  {
    name: 'Suspicious',
    icon: Lightbulb,
  },
  {
    name: 'High Volume',
    icon: LineChart,
  },
  {
    name: 'Frequent',
    icon: Shield,
  },
  {
    name: 'Anomalies',
    icon: AlertTriangle,
  },
  {
    name: 'Alerts',
    icon: FileText,
  },
  {
    name: 'Risk Assessment',
    icon: Database,
  },
];

export function RiskSources() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Sources</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
          {riskSources.map(source => (
            <div key={source.name} className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <source.icon className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">{source.name}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
