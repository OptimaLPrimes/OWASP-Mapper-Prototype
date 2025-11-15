'use client';
import {
  BarChart3,
  BrainCircuit,
  LayoutDashboard,
  Network,
  Siren,
  ArrowRight
} from 'lucide-react';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import BurndownChart from '@/components/dashboard/burndown-chart';
import CriticalPathAnalysis from '@/components/dashboard/critical-path-analysis';
import GanttChart from '@/components/dashboard/gantt-chart';
import { Logo } from '@/components/logo';
import { mockBurndownData, mockMilestones, mockProjects } from '@/lib/data';

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-lg font-semibold">OWASP Mapper</span>
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        <Link
          href="#features"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Features
        </Link>
        <Link
          href="#pricing"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Pricing
        </Link>
        <Link
          href="#contact"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Contact
        </Link>
      </nav>
      <div className="flex items-center gap-2">
        <Button variant="outline">Log In</Button>
        <Button>Sign Up</Button>
      </div>
    </header>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="flex flex-col items-center justify-center space-y-6 pt-32 pb-16 text-center">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Visualize Your OWASP Project Milestones
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Gain clarity and control over your project timelines. Track
              progress, identify risks, and manage dependencies with our
              powerful visualization tools.
            </p>
          </div>
          <div className="space-x-4">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Get Started Free <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </section>

        <section id="features" className="w-full bg-muted py-12 md:py-24 lg:py-32">
          <div className="container mx-auto grid max-w-5xl items-center justify-center gap-8 px-4 md:px-6">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Powerful Features for Project Success
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                From Gantt charts to AI-powered analysis, we provide the tools you need to keep your projects on track.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
               <Card className="col-span-1 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LayoutDashboard /> Milestone Timelines
                  </CardTitle>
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
              <Card>
                <CardHeader>
                   <CardTitle className="flex items-center gap-2">
                    <BarChart3 /> Burndown Chart
                  </CardTitle>
                  <CardDescription>
                    Track progress and predict completion dates with velocity tracking.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <BurndownChart data={mockBurndownData} />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit /> Critical Path AI Analysis
                  </CardTitle>
                  <CardDescription>
                    Let our AI identify critical tasks that need your immediate attention.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CriticalPathAnalysis />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Ready to Take Control of Your Projects?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Sign up today and start visualizing your path to success. No credit card required.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
                <Button asChild size="lg" className="w-full">
                  <Link href="/dashboard">
                    Sign Up for Free
                  </Link>
                </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex w-full shrink-0 flex-col items-center justify-between gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} OWASP Milestone Mapper. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:ml-auto sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
