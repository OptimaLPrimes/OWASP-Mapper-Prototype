'use client';

import {
  eachDayOfInterval,
  differenceInDays,
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  addMonths,
} from 'date-fns';
import * as React from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { Milestone, Project } from '@/lib/types';
import { cn } from '@/lib/utils';

interface GanttChartProps {
  milestones: Milestone[];
  projects: Project[];
}

export default function GanttChart({ milestones, projects }: GanttChartProps) {
  const chartStartDate = React.useMemo(() => {
    if (milestones.length === 0) return startOfMonth(new Date());
    const allStartDates = milestones.map((m) => parseISO(m.startDate));
    return startOfMonth(new Date(Math.min(...allStartDates.map(d => d.getTime()))));
  }, [milestones]);

  const chartEndDate = React.useMemo(() => {
    if (milestones.length === 0) return endOfMonth(addMonths(new Date(), 1));
    const allEndDates = milestones.map((m) => parseISO(m.endDate));
    return endOfMonth(addMonths(new Date(Math.max(...allEndDates.map(d => d.getTime()))), 1));
  }, [milestones]);

  const totalDays = differenceInDays(chartEndDate, chartStartDate) + 1;
  const days = eachDayOfInterval({ start: chartStartDate, end: chartEndDate });
  const months = React.useMemo(() => {
    const monthMap = new Map<string, number>();
    days.forEach(day => {
        const monthKey = format(day, 'MMM yyyy');
        monthMap.set(monthKey, (monthMap.get(monthKey) || 0) + 1);
    });
    return Array.from(monthMap.entries());
  }, [days]);

  const projectsById = new Map(projects.map((p) => [p.id, p]));

  return (
    <TooltipProvider>
      <div className="relative overflow-x-auto rounded-lg border bg-card-foreground/5">
        <div className="sticky top-0 z-10 bg-card">
          <div className="grid" style={{ gridTemplateColumns: `250px 1fr` }}>
            <div className="border-b border-r p-2 text-sm font-semibold text-muted-foreground">
              Project / Milestone
            </div>
            <div className="grid grid-cols-1 border-b">
                <div className="flex">
                    {months.map(([month, dayCount]) => (
                        <div key={month} style={{ width: `${(dayCount / totalDays) * 100}%` }} className="border-r p-2 text-center text-sm font-semibold text-muted-foreground">
                            {month}
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: `250px 1fr` }}>
          {/* Milestone Rows */}
          <div className="divide-y border-r">
            {milestones.map((milestone) => {
              const project = projectsById.get(milestone.projectId);
              return (
                <div key={milestone.id} className="flex h-12 items-center px-2">
                  <div className="flex items-center gap-2 truncate">
                    {project && (
                       <Avatar className="h-6 w-6">
                        <AvatarImage src={project.avatarUrl} alt={project.name} data-ai-hint={project.avatarHint} />
                        <AvatarFallback>{project.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <span className="truncate text-sm">{milestone.name}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Timeline Grid */}
          <div className="relative grid divide-y">
            {/* Background day lines */}
            <div className="absolute inset-0 flex">
                {days.map((day, i) => (
                    <div key={i} className={cn("w-full border-r", format(day, 'E') === 'Sun' && "bg-muted/40")}></div>
                ))}
            </div>
            {milestones.map((milestone) => {
              const startDate = parseISO(milestone.startDate);
              const endDate = parseISO(milestone.endDate);
              const startOffset = differenceInDays(startDate, chartStartDate);
              const duration = differenceInDays(endDate, startDate) + 1;

              const left = (startOffset / totalDays) * 100;
              const width = (duration / totalDays) * 100;
              const project = projectsById.get(milestone.projectId);

              return (
                <div key={milestone.id} className="relative h-12">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div
                        className="absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 transition-all hover:scale-[1.02] hover:shadow-lg border border-dotted border-white/30"
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                        <Progress
                          value={milestone.completedPercentage}
                          className="h-6"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xs font-medium text-white drop-shadow-sm">
                                {milestone.completedPercentage}%
                            </span>
                        </div>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <div className="flex items-center gap-2">
                            {project && (
                                <Avatar className="h-5 w-5">
                                    <AvatarImage src={project.avatarUrl} alt={project.name} data-ai-hint={project.avatarHint}/>
                                    <AvatarFallback>{project.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                            <p className="font-semibold">{project?.name}</p>
                        </div>
                      <p className="font-semibold text-lg">{milestone.name}</p>
                      <p className="text-muted-foreground">
                        {format(startDate, 'MMM d')} - {format(endDate, 'MMM d, yyyy')}
                      </p>
                      <p>Progress: {milestone.completedPercentage}%</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
