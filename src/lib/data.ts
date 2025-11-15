import { addDays, formatISO } from 'date-fns';
import type {
  Project,
  Milestone,
  Dependency,
  Issue,
  BurndownDataPoint,
} from './types';

const today = new Date();

export const mockProjects: Project[] = [
  {
    id: 'p1',
    name: 'Project Firefly',
    owner: 'Alice Johnson',
    avatarUrl: 'https://picsum.photos/seed/p1/40/40',
    avatarHint: 'abstract art'
  },
  {
    id: 'p2',
    name: 'Quantum Leap',
    owner: 'Bob Williams',
    avatarUrl: 'https://picsum.photos/seed/p2/40/40',
    avatarHint: 'night sky'
  },
  {
    id: 'p3',
    name: 'Project Phoenix',
    owner: 'Charlie Brown',
    avatarUrl: 'https://picsum.photos/seed/p3/40/40',
    avatarHint: 'fiery bird'
  },
];

export const mockMilestones: Milestone[] = [
  // Project Firefly
  {
    id: 'm1',
    name: 'Initial Design',
    projectId: 'p1',
    startDate: formatISO(today),
    endDate: formatISO(addDays(today, 15)),
    completedPercentage: 100,
    riskScore: 2,
  },
  {
    id: 'm2',
    name: 'API Development',
    projectId: 'p1',
    startDate: formatISO(addDays(today, 10)),
    endDate: formatISO(addDays(today, 40)),
    completedPercentage: 45,
    riskScore: 8, // High risk, behind schedule
  },
  {
    id: 'm3',
    name: 'Frontend Implementation',
    projectId: 'p1',
    startDate: formatISO(addDays(today, 25)),
    endDate: formatISO(addDays(today, 60)),
    completedPercentage: 20,
    riskScore: 5,
  },
  // Quantum Leap
  {
    id: 'm4',
    name: 'Research Phase',
    projectId: 'p2',
    startDate: formatISO(addDays(today, 5)),
    endDate: formatISO(addDays(today, 35)),
    completedPercentage: 90,
    riskScore: 3,
  },
  {
    id: 'm5',
    name: 'Prototype Build',
    projectId: 'p2',
    startDate: formatISO(addDays(today, 40)),
    endDate: formatISO(addDays(today, 70)),
    completedPercentage: 0,
    riskScore: 6,
  },
  // Project Phoenix
  {
    id: 'm6',
    name: 'Core Module Refactor',
    projectId: 'p3',
    startDate: formatISO(addDays(today, 45)),
    endDate: formatISO(addDays(today, 80)),
    completedPercentage: 10,
    riskScore: 7,
  },
  {
    id: 'm7',
    name: 'Documentation',
    projectId: 'p3',
    startDate: formatISO(addDays(today, 81)),
    endDate: formatISO(addDays(today, 95)),
    completedPercentage: 0,
    riskScore: 2,
  },
];

export const mockDependencies: Dependency[] = [
  { source: 'm1', target: 'm2' },
  { source: 'm1', target: 'm3' },
  { source: 'm2', target: 'm5' }, // Cross-project dependency
  { source: 'm5', target: 'm6' }, // Cross-project dependency
  { source: 'm6', target: 'm7' },
];

export const mockIssues: Issue[] = [
  {
    id: 'i1',
    title: 'Authentication service outage',
    milestoneId: 'm2',
    status: 'delayed',
  },
  {
    id: 'i2',
    title: 'Design library not compatible',
    milestoneId: 'm3',
    status: 'open',
  },
];

export const mockBurndownData: BurndownDataPoint[] = [
  { day: 0, planned: 100, actual: 100 },
  { day: 1, planned: 95, actual: 98 },
  { day: 2, planned: 90, actual: 92 },
  { day: 3, planned: 85, actual: 88 },
  { day: 4, planned: 80, actual: 85 },
  { day: 5, planned: 75, actual: 82 },
  { day: 6, planned: 70, actual: 78 },
  { day: 7, planned: 65, actual: 75 },
  { day: 8, planned: 60, actual: null },
  { day: 9, planned: 55, actual: null },
  { day: 10, planned: 50, actual: null },
  { day: 11, planned: 45, actual: null },
  { day: 12, planned: 40, actual: null },
  { day: 13, planned: 35, actual: null },
  { day: 14, planned: 30, actual: null },
];
