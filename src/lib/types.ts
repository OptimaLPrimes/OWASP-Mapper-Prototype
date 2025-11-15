// Represents a Project from the OWASP Nest API
export interface Project {
  id: string;
  name: string;
  owner: string;
  avatarUrl: string;
  avatarHint: string;
}

// Represents an Event (as a Milestone) from the OWASP Nest API
export interface Milestone {
  id: string;
  name: string;
  projectId: string;
  startDate: string; // ISO 8601 format
  endDate: string; // ISO 8601 format
  completedPercentage: number;
  riskScore: number; // 1-10
}

export interface Dependency {
  source: string; // milestone ID
  target: string; // milestone ID
}

export interface Issue {
  id: string;
  title: string;
  milestoneId: string;
  status: 'open' | 'closed' | 'delayed';
}

export interface BurndownDataPoint {
  day: number;
  planned: number;
  actual: number | null;
}
