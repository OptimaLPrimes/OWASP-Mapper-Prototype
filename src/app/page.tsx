'use client';
import {
  BarChart3,
  BrainCircuit,
  LayoutDashboard,
  Menu,
  Network,
  Settings,
  Siren,
  User,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  mockBurndownData,
  mockDependencies,
  mockMilestones,
  mockProjects,
} from '@/lib/data';

import BurndownChart from '@/components/dashboard/burndown-chart';
import CriticalPathAnalysis from '@/components/dashboard/critical-path-analysis';
import DependencyImpact from '@/components/dashboard/dependency-impact';
import GanttChart from '@/components/dashboard/gantt-chart';
import RiskAlerts from '@/components/dashboard/risk-alerts';
import { Logo } from '@/components/logo';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

function Header() {
  const { isMobile } = useSidebar();
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <div className="flex items-center gap-2">
        {isMobile && (
          <SidebarTrigger asChild>
            <Menu />
          </SidebarTrigger>
        )}
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="rounded-full border-2 border-transparent transition-colors hover:border-primary focus:border-primary focus:outline-none">
            <Avatar className="h-9 w-9">
              {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" />}
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="relative min-h-screen w-full">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-lg font-semibold">OWASP Mapper</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive
                  tooltip={{ children: 'Dashboard' }}
                >
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Analytics' }}>
                  <BarChart3 />
                  <span>Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Dependencies' }}>
                  <Network />
                  <span>Dependencies</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Alerts' }}>
                  <Siren />
                  <span>Alerts</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Settings' }}>
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <Header />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <Card className="col-span-1 md:col-span-2 xl:col-span-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network /> Milestone Timelines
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

              <Card className="col-span-1 md:col-span-1 xl:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 /> Burndown Chart
                  </CardTitle>
                  <CardDescription>
                    Tracking completion velocity for Project Firefly.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <BurndownChart data={mockBurndownData} />
                </CardContent>
              </Card>

              <Card className="col-span-1 md:col-span-1 xl:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Siren /> Risk Alerts
                  </CardTitle>
                  <CardDescription>
                    Real-time alerts for at-risk milestones.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RiskAlerts
                    milestones={mockMilestones}
                    projects={mockProjects}
                  />
                </CardContent>
              </Card>

              <Card className="col-span-1 md:col-span-2 xl:col-span-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BrainCircuit /> Critical Path AI Analysis
                  </CardTitle>
                  <CardDescription>
                    AI-powered action items for tasks on the critical path that
                    need immediate attention.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CriticalPathAnalysis />
                </CardContent>
              </Card>

              <Card className="col-span-1 md:col-span-2 xl:col-span-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network /> Dependency Impact
                  </CardTitle>
                  <CardDescription>
                    Visualization of how delays in one milestone ripple across
                    dependent projects.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DependencyImpact
                    milestones={mockMilestones}
                    dependencies={mockDependencies}
                    projects={mockProjects}
                    startMilestoneId="m2"
                  />
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
