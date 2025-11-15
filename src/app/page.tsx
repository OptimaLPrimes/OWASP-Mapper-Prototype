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
} from 'lucide-react';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { Logo } from '@/components/logo';

function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-lg font-semibold">OWASP Mapper</span>
      </Link>
      <nav className="hidden items-center gap-6 md:flex">
        <Link
          href="/gantt"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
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

function FloatingIcon({ icon: Icon, className }: {icon: React.ElementType, className?: string}) {
  return (
    <div className={`absolute rounded-full bg-card p-3 shadow-lg ${className}`}>
      <Icon className="h-6 w-6 text-primary" />
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative w-full overflow-hidden pt-24 md:pt-32 lg:pt-40">
           <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col items-start justify-center space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Visualize Your OWASP Project Milestones
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Gain clarity and control over your project timelines. Track progress, identify risks, and manage dependencies with our powerful visualization tools.
              </p>
               <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/gantt">
                    Get Started Free <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative flex h-[400px] items-center justify-center">
              {/* Central decorative element */}
              <div className="absolute h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
              <div className="absolute h-48 w-48 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow"></div>

              {/* Existing and new icons with adjusted positions and animations */}
              <FloatingIcon icon={BarChart3} className="top-0 left-10 animate-[bounce_3s_ease-in-out_infinite]" />
              <FloatingIcon icon={CalendarCheck} className="bottom-10 right-0 animate-[bounce_3.5s_ease-in-out_infinite]" />
              <FloatingIcon icon={ShieldCheck} className="top-1/4 -right-4 animate-[bounce_4s_ease-in-out_infinite]" />
              <FloatingIcon icon={FileText} className="bottom-1/3 -left-8 animate-[bounce_3.2s_ease-in-out_infinite]" />
              <FloatingIcon icon={CheckCircle2} className="-top-8 right-1/3 animate-[bounce_3.8s_ease-in-out_infinite]" />
              <FloatingIcon icon={GitMerge} className="top-1/2 -left-16 animate-[bounce_4.2s_ease-in-out_infinite]" />
              <FloatingIcon icon={AlertTriangle} className="bottom-0 left-1/4 animate-[bounce_3.6s_ease-in-out_infinite]" />
              <FloatingIcon icon={LineChart} className="-top-4 left-1/3 animate-[bounce_4.5s_ease-in-out_infinite]" />
              <FloatingIcon icon={Users} className="bottom-1/4 -right-10 animate-[bounce_3.3s_ease-in-out_infinite]" />
              <FloatingIcon icon={Target} className="top-1/3 right-1/4 animate-[bounce_3.1s_ease-in-out_infinite_0.5s]" />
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
                  <Link href="/gantt">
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
