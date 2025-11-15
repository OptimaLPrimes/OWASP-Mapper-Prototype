import { ArrowRight } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Dependency, Milestone, Project } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { format, parseISO } from 'date-fns';

interface DependencyImpactProps {
  milestones: Milestone[];
  dependencies: Dependency[];
  projects: Project[];
  startMilestoneId: string;
}

export default function DependencyImpact({
  milestones,
  dependencies,
  projects,
  startMilestoneId,
}: DependencyImpactProps) {
  const milestonesById = new Map(milestones.map((m) => [m.id, m]));
  const projectsById = new Map(projects.map((p) => [p.id, p]));

  const dependencyChain: Milestone[] = [];
  let currentMilestone = milestonesById.get(startMilestoneId);

  if (currentMilestone) {
    dependencyChain.push(currentMilestone);
    while (dependencyChain.length < 5) {
      const nextDep = dependencies.find(
        (d) => d.source === currentMilestone?.id
      );
      if (nextDep) {
        currentMilestone = milestonesById.get(nextDep.target);
        if (currentMilestone) {
          dependencyChain.push(currentMilestone);
        } else {
          break;
        }
      } else {
        break;
      }
    }
  }

  if (dependencyChain.length <= 1) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        No significant dependency chain found for the selected milestone.
      </p>
    );
  }

  return (
    <div className="flex items-center gap-4 overflow-x-auto p-2">
      {dependencyChain.map((milestone, index) => {
        const project = projectsById.get(milestone.projectId);
        const isDelayed = index === 0;

        return (
          <div key={milestone.id} className="flex items-center gap-4">
            <Card
              className={cn(
                'w-64 shrink-0',
                isDelayed && 'border-destructive bg-destructive/10'
              )}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  {project && (
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={project.avatarUrl} alt={project.name} data-ai-hint={project.avatarHint} />
                      <AvatarFallback>{project.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  {milestone.name}
                </CardTitle>
                <CardDescription>
                  {isDelayed && (
                    <span className="font-semibold text-destructive">
                      DELAYED
                    </span>
                  )}
                  {!isDelayed && (
                    <span className="font-semibold text-yellow-600">
                      IMPACTED
                    </span>
                  )}
                  <p>Due: {format(parseISO(milestone.endDate), 'MMM d, yyyy')}</p>
                </CardDescription>
              </CardHeader>
            </Card>
            {index < dependencyChain.length - 1 && (
              <ArrowRight className="h-8 w-8 shrink-0 text-muted-foreground" />
            )}
          </div>
        );
      })}
    </div>
  );
}
