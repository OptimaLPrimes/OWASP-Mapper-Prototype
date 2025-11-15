import type { Project, Milestone } from './types';

const API_BASE_URL = 'https://nest.owasp.dev/api/v0';

// Helper to create a consistent placeholder avatar
const createAvatar = (seed: string) => ({
    avatarUrl: `https://picsum.photos/seed/${seed}/40/40`,
    avatarHint: 'abstract art'
});

// Fetches all projects from the OWASP Nest API
export async function getProjects(): Promise<Project[]> {
    const response = await fetch(`${API_BASE_URL}/projects`);
    if (!response.ok) {
        throw new Error('Failed to fetch projects');
    }
    const data = await response.json();
    // Map API data to our Project type
    return data.map((project: any) => ({
        id: project.id,
        name: project.name,
        owner: project.leader,
        ...createAvatar(project.id)
    }));
}

// Fetches all events and maps them to Milestones
export async function getMilestones(): Promise<Milestone[]> {
    const response = await fetch(`${API_BASE_URL}/events`);
    if (!response.ok) {
        throw new Error('Failed to fetch events');
    }
    const data = await response.json();
    // Map API event data to our Milestone type
    return data.filter((event: any) => event.project_id && event.start_date && event.end_date)
               .map((event: any) => ({
                   id: event.id,
                   name: event.name,
                   projectId: event.project_id,
                   startDate: new Date(event.start_date).toISOString(),
                   endDate: new Date(event.end_date).toISOString(),
                   // Add placeholder values for properties not in the API
                   completedPercentage: Math.floor(Math.random() * 100),
                   riskScore: Math.floor(Math.random() * 10) + 1,
               }));
}
