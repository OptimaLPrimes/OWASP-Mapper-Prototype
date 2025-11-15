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
import { mockMilestones, mockProjects } from '@/lib/data';
import { Button } from '@/components/ui/button';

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
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Milestone Timelines (Gantt Chart)</CardTitle>
              <CardDescription>
                Interactive Gantt chart showing milestone timelines across all
                projects.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GanttChart
                milestones={mockMilestones}
                projects={mockProjects}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
