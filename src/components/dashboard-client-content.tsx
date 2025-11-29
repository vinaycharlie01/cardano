'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, PieChart, Pie, Cell } from 'recharts';
import { Activity } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const chartData = [
  { month: 'January', desktop: 186 },
  { month: 'February', desktop: 305 },
  { month: 'March', desktop: 237 },
  { month: 'April', desktop: 73 },
  { month: 'May', desktop: 209 },
  { month: 'June', desktop: 214 },
];

const chartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--chart-1))',
  },
};

const analysisResultsData = [
  { name: 'Patterns', value: 75, color: 'hsl(var(--chart-1))' },
  { name: 'Transaction', value: 10, color: 'hsl(var(--chart-2))' },
  { name: 'Wallet', value: 5, color: 'hsl(var(--chart-3))' },
  { name: 'Recommend', value: 2, color: 'hsl(var(--chart-4))' },
];

export function DashboardClientContent() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Your Analytics</CardTitle>
          <CardDescription>Transaction Details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center flex-col">
            <div className="w-32 h-32 flex items-center justify-center rounded-full bg-muted/50 animate-pulse">
              <Activity className="w-16 h-16 text-muted-foreground" />
            </div>
            <p className="mt-4 text-lg font-semibold">AI analyzing...</p>
            <p className="text-sm text-muted-foreground">Score: 75/100</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="w-full">
              <ChartContainer config={{}} className="h-24 w-full">
                <PieChart accessibilityLayer>
                  <Pie
                    data={analysisResultsData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={50}
                    fill="#8884d8"
                  >
                    {analysisResultsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
            </div>
            <div className="flex flex-col gap-2 text-sm w-full">
              {analysisResultsData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <span className="ml-auto font-semibold">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
