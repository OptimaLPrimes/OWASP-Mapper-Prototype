'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import GanttChart from '@/components/dashboard/gantt-chart';
import { Logo } from '@/components/logo';
import { mockDependencies, mockMilestones, mockProjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RiskAlerts from '@/components/dashboard/risk-alerts';
import DependencyImpact from '@/components/dashboard/dependency-impact';
import { Bell, Network } from 'lucide-react';

function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-lg font-semibold">OWASP Mapper</span>
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        <Link
          href="/gantt"
          className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
        >
          Gantt
        </Link>
        <Link
          href="/burndown"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Burndown
        </Link>
        <Link
          href="/analysis"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Analysis
        </Link>
      </nav>
      <div className="flex items-center gap-2">
        <Button variant="outline">Log In</Button>
        <Button>Sign Up</Button>
      </div>
    </header>
  );
}

export default function GanttPage() {
  const highRiskMilestone = mockMilestones.find(m => m.riskScore >= 7);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto grid gap-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Project Timelines
            </h1>
            <p className="text-muted-foreground">
              Visualize milestones, dependencies, and progress across all your
              projects.
            </p>
          </div>

          <Card className="overflow-hidden">
             <CardHeader>
              <CardTitle>Milestone Gantt Chart</CardTitle>
              <CardDescription>
                Interactive timeline of all project milestones.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GanttChart
                milestones={mockMilestones}
                projects={mockProjects}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle>Project Analysis</CardTitle>
                <CardDescription>
                    Identify potential risks and dependency bottlenecks.
                </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="risks">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="risks">
                    <Bell className="mr-2" />
                    Risk Alerts
                  </TabsTrigger>
                  <TabsTrigger value="dependencies">
                    <Network className="mr-2" />
                    Dependency Chains
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="risks" className="pt-4">
                  <RiskAlerts
                    milestones={mockMilestones}
                    projects={mockProjects}
                  />
                </TabsContent>
                <TabsContent value="dependencies" className="pt-4">
                   <DependencyImpact
                    milestones={mockMilestones}
                    dependencies={mockDependencies}
                    projects={mockProjects}
                    startMilestoneId={highRiskMilestone ? highRiskMilestone.id : 'm2'}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

    