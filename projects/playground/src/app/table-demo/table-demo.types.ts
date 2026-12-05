export type TeamStatus = 'active' | 'invited' | 'suspended';

export interface TeamMember {
    id: number;
    name: string;
    email: string;
    role: string;
    status: TeamStatus;
    progress: number;
    joined: string;
    salary: number;
}
