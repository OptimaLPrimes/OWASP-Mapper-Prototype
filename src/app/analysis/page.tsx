'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CriticalPathAnalysis from '@/components/dashboard/critical-path-analysis';
import { Logo } from '@/components/logo';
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
          className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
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

export default function AnalysisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight">
              Critical Path AI Analysis
            </h1>
            <p className="mb-6 text-muted-foreground">
              Let our AI identify critical tasks that need your immediate
              attention.
            </p>
          </div>
          <Card className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <CardHeader>
              <CardTitle>Project Data Context</CardTitle>
              <CardDescription>
                The AI will use the following data to generate action items.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CriticalPathAnalysis />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
