'use client';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  FileText,
  ShieldCheck,
  GitMerge,
  AlertTriangle,
  LineChart,
  Users,
  Target,
  LayoutGrid,
  GitBranchPlus,
  BrainCircuit,
  TrendingUp,
  Network,
  Siren,
} from 'lucide-react';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { Logo } from '@/components/logo';

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-primary/10 bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-lg font-semibold">OWASP Mapper</span>
      </Link>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        <Link
          href="/"
          className="text-foreground transition-colors hover:text-foreground"
        >
          Home
        </Link>
        <Link
          href="/gantt"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Gantt
        </Link>
        <Link
          href="/burndown"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Burndown
        </Link>
        <Link
          href="/analysis"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Analysis
        </Link>
      </nav>
      <div className="w-[170px]"></div> {/* Spacer for centering */}
    </header>
  );
}

function BlueprintIcon({ icon: Icon, className }: {icon: React.ElementType, className?: string}) {
  return (
    <div className={`absolute flex items-center justify-center rounded-full bg-background p-2 shadow-lg shadow-primary/20 border border-primary/30 ${className}`}>
      <Icon className="h-5 w-5 text-primary animate-[pulse_5s_ease-in-out_infinite]" />
    </div>
  )
}

function BlueprintHero() {
  return (
    <div className="relative flex h-[400px] items-center justify-center">
      {/* Animated Grid */}
      <div className="absolute inset-0 z-0 blueprint-grid animate-[pulse_10s_ease-in-out_infinite]"/>
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/0 via-background/50 to-background"></div>

      {/* Central Structure */}
      <div className="relative z-20 flex h-72 w-72 items-center justify-center">
        <div className="absolute h-full w-full rounded-full border-2 border-dashed border-primary/30 animate-[spin-slow_40s_linear_infinite]"></div>
        <div className="absolute h-5/6 w-5/6 rounded-full border border-primary/30 animate-[spin-slow_30s_linear_infinite_reverse]"></div>
        <div className="absolute h-3/4 w-3/4 rounded-full border border-primary/20"></div>
        <LayoutGrid className="h-20 w-20 text-primary/70 animate-[pulse_3s_ease-in-out_infinite]" />

        {/* Outer connecting icons */}
        <BlueprintIcon icon={GitMerge} className="top-[-20px] left-1/2 -translate-x-1/2" />
        <BlueprintIcon icon={CalendarCheck} className="bottom-[-20px] left-1/2 -translate-x-1/2" />
        <BlueprintIcon icon={ShieldCheck} className="left-[-20px] top-1/2 -translate-y-1/2" />
        <BlueprintIcon icon={Target} className="right-[-20px] top-1/2 -translate-y-1/2" />
        
        {/* Diagonal connecting icons */}
        <BlueprintIcon icon={FileText} className="top-2 right-2" />
        <BlueprintIcon icon={BarChart3} className="top-2 left-2" />
        <BlueprintIcon icon={Users} className="bottom-2 right-2" />
        <BlueprintIcon icon={LineChart} className="bottom-2 left-2" />

        {/* Orbiting Icons */}
        <div className="absolute h-full w-full animate-[spin-slow_25s_linear_infinite]">
          <BlueprintIcon icon={CheckCircle2} className="top-12 -left-4" />
        </div>
        <div className="absolute h-full w-full animate-[spin-slow_35s_linear_infinite_reverse]">
          <BlueprintIcon icon={AlertTriangle} className="bottom-8 -right-3" />
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="relative w-full overflow-hidden pt-24 md:pt-32 lg:pt-40">
           <div className="container mx-auto grid animate-fade-in-up gap-10 px-4 md:grid-cols-2 md:gap-16">
            <div className="z-10 flex flex-col items-start justify-center space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                Visualize Your OWASP Project Milestones
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Gain clarity and control over your project timelines. Track progress, identify risks, and manage dependencies with our powerful visualization tools.
              </p>
               <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/gantt">
                    Get Started <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            <BlueprintHero />
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Clarity at Every Phase
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our tool provides a suite of features designed to bring transparency and insight to your project management workflow.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              <Card className="transform-gpu transition-all duration-300 ease-out hover:scale-105 hover:shadow-primary/20 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <GitBranchPlus className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Gantt Charts</CardTitle>
                  <CardDescription>
                    Visualize project timelines and milestone progress in a clear, interactive format.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="transform-gpu transition-all duration-300 ease-out hover:scale-105 hover:shadow-primary/20 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Burndown & Velocity</CardTitle>
                  <CardDescription>
                    Track remaining work and monitor team velocity to forecast completion dates.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="transform-gpu transition-all duration-300 ease-out hover:scale-105 hover:shadow-primary/20 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                   <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>AI-Powered Analysis</CardTitle>
                  <CardDescription>
                    Leverage AI to analyze your project's critical path and identify high-priority action items.
                  </CardDescription>
                </CardHeader>
              </Card>
               <Card className="transform-gpu transition-all duration-300 ease-out hover:scale-105 hover:shadow-primary/20 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                   <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Siren className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Risk Alerts</CardTitle>
                  <CardDescription>
                    Automatically flag high-risk milestones based on progress and potential delays.
                  </CardDescription>
                </CardHeader>
              </Card>
               <Card className="transform-gpu transition-all duration-300 ease-out hover:scale-105 hover:shadow-primary/20 hover:shadow-xl">
                <CardHeader className="items-center text-center">
                   <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Network className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Dependency Chains</CardTitle>
                  <CardDescription>
                    Visualize the impact of delays by tracing dependency chains across projects.
                  </CardDescription>
                </CardHeader>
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
                Start visualizing your path to success. Our tools are free and open-source.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
                <Button asChild size="lg" className="w-full">
                  <Link href="/gantt">
                    Explore Dashboard
                  </Link>
                </Button>
            </div>
          </div>
        </section>
      </main>
       <footer className="border-t border-primary/10 bg-background">
        <div className="container mx-auto px-4 py-8 md:px-6">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link href="/" className="mb-4 flex items-center gap-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-lg font-semibold">OWASP Mapper</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                Visualizing progress for a more secure open web. An intuitive tool for tracking OWASP project milestones.
              </p>
            </div>
            <div className="md:col-span-2">
              <h4 className="mb-4 font-semibold text-foreground">Product</h4>
              <nav className="flex flex-col space-y-2">
                <Link href="/gantt" className="text-sm text-muted-foreground hover:text-foreground">Gantt View</Link>
                <Link href="/burndown" className="text-sm text-muted-foreground hover:text-foreground">Burndown</Link>
                <Link href="/analysis" className="text-sm text-muted-foreground hover:text-foreground">AI Analysis</Link>
              </nav>
            </div>
            <div className="md:col-span-2">
              <h4 className="mb-4 font-semibold text-foreground">Resources</h4>
              <nav className="flex flex-col space-y-2">
                <Link href="https://owasp.org/" target="_blank" className="text-sm text-muted-foreground hover:text-foreground">OWASP Foundation</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Documentation</Link>
                 <Link href="https://nest.owasp.dev/api/v0/docs" target="_blank" className="text-sm text-muted-foreground hover:text-foreground">API Docs</Link>
              </nav>
            </div>
            <div className="md:col-span-2">
              <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
              <nav className="flex flex-col space-y-2">
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
              </nav>
            </div>
          </div>
          <div className="mt-8 border-t border-primary/10 pt-6 text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} OWASP Milestone Mapper. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
