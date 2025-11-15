import { ArrowDown, ArrowUp, Rocket, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BurndownDataPoint } from '@/lib/types';
import { Badge } from '../ui/badge';

interface VelocityTrackerProps {
  data: BurndownDataPoint[];
}

function calculateMetrics(data: BurndownDataPoint[]) {
  const completedData = data.filter((d) => d.actual !== null);
  if (completedData.length < 2) {
    return {
      velocity: 0,
      tasksRemaining: data[0]?.planned || 0,
      projection: 'N/A',
      trend: 'stable',
    };
  }

  const lastCompletedPoint = completedData[completedData.length - 1];
  const totalTasks = data[0].planned;
  const tasksDone = totalTasks - (lastCompletedPoint.actual ?? 0);
  const daysElapsed = lastCompletedPoint.day;
  const velocity = daysElapsed > 0 ? parseFloat((tasksDone / daysElapsed).toFixed(1)) : 0;

  const tasksRemaining = totalTasks - tasksDone;
  const projectedDays = velocity > 0 ? Math.ceil(tasksRemaining / velocity) : Infinity;
  const projection = isFinite(projectedDays)
    ? `~${projectedDays} more days`
    : 'At current rate, will not complete';

  const plannedTasks = data[daysElapsed]?.planned ?? 0;
  const trend = (lastCompletedPoint.actual ?? 0) > plannedTasks ? 'behind' : 'ahead';

  return { velocity, tasksRemaining, projection, trend };
}

export default function VelocityTracker({ data }: VelocityTrackerProps) {
  const { velocity, tasksRemaining, projection, trend } = calculateMetrics(data);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg. Velocity</CardTitle>
          <Rocket className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{velocity} tasks/day</div>
          <p className="text-xs text-muted-foreground">
            Average tasks completed per day
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tasks Remaining</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{tasksRemaining}</div>
          <p className="text-xs text-muted-foreground">
            Work left to reach the goal
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Schedule Trend</CardTitle>
          {trend === 'ahead' ? (
            <ArrowDown className="h-4 w-4 text-green-500" />
          ) : (
            <ArrowUp className="h-4 w-4 text-red-500" />
          )}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold capitalize">
            {trend === 'ahead' ? (
              <Badge variant="outline" className="text-green-500 border-green-500/50">Ahead of Plan</Badge>
            ) : (
              <Badge variant="destructive">Behind Plan</Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Compared to the planned timeline
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Projected Finish</CardTitle>
          <div className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{projection}</div>
          <p className="text-xs text-muted-foreground">
            Based on current average velocity
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
