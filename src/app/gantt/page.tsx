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
import { mockDependencies, mockProjects, mockMilestones } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RiskAlerts from '@/components/dashboard/risk-alerts';
import DependencyImpact from '@/components/dashboard/dependency-impact';
import { Bell, Network, ServerCrash } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getMilestones, getProjects } from '@/lib/owasp-api';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import type { Milestone, Project } from '@/lib/types';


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

function GanttPageContent({ projects, milestones }: { projects: Project[], milestones: Milestone[] }) {
    const highRiskMilestone = milestones.find(m => m.riskScore >= 7);

    return (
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
                milestones={milestones}
                projects={projects}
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
                    milestones={milestones}
                    projects={projects}
                  />
                </TabsContent>
                <TabsContent value="dependencies" className="pt-4">
                   <DependencyImpact
                    milestones={milestones}
                    dependencies={mockDependencies}
                    projects={projects}
                    startMilestoneId={highRiskMilestone ? highRiskMilestone.id : 'm2'}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
    )
}

function LoadingState() {
    return (
        <div className="container mx-auto grid gap-8">
            <div>
                <Skeleton className="h-10 w-1/2" />
                <Skeleton className="mt-2 h-5 w-3/4" />
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="mt-2 h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-64 w-full" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="mt-2 h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-40 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}


export default function GanttPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(null);
        setIsUsingMockData(false);
        const [apiProjects, apiMilestones] = await Promise.all([
            getProjects(),
            getMilestones()
        ]);
        
        // Filter milestones to only include those that belong to a fetched project
        const projectIds = new Set(apiProjects.map(p => p.id));
        const filteredMilestones = apiMilestones.filter(m => projectIds.has(m.projectId));

        setProjects(apiProjects);
        setMilestones(filteredMilestones);

      } catch (e) {
        setError('Failed to fetch live data from the OWASP Nest API.');
        setProjects(mockProjects);
        setMilestones(mockMilestones);
        setIsUsingMockData(true);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        {isUsingMockData && (
          <div className="container mx-auto mb-4">
            <Alert variant="destructive">
                <ServerCrash className="h-4 w-4" />
                <AlertTitle>Now Showing Demo Data</AlertTitle>
                <AlertDescription>
                    {error} Falling back to mock data.
                </AlertDescription>
            </Alert>
          </div>
        )}
        {isLoading ? (
          <LoadingState />
        ) : (
          <GanttPageContent projects={projects} milestones={milestones} />
        )}
      </main>
    </div>
  );
}
