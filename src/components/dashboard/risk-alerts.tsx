import { AlertTriangle } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Milestone, Project } from '@/lib/types';

interface RiskAlertsProps {
  milestones: Milestone[];
  projects: Project[];
}

export default function RiskAlerts({ milestones, projects }: RiskAlertsProps) {
  const highRiskMilestones = milestones
    .filter((m) => m.riskScore >= 7)
    .sort((a, b) => b.riskScore - a.riskScore);

  const projectsById = new Map(projects.map((p) => [p.id, p]));

  if (highRiskMilestones.length === 0) {
    return (
      <div className="text-center text-sm text-muted-foreground">
        No high-risk milestones at the moment.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {highRiskMilestones.map((milestone) => {
        const project = projectsById.get(milestone.projectId);
        return (
          <Alert key={milestone.id} variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>
              High Risk: {milestone.name} ({project?.name})
            </AlertTitle>
            <AlertDescription>
              This milestone has a risk score of {milestone.riskScore}/10 and is
              only {milestone.completedPercentage}% complete. Immediate
              attention may be required.
            </AlertDescription>
          </Alert>
        );
      })}
    </div>
  );
}
