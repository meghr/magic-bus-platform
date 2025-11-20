export type UserRole = 'admin' | 'volunteer' | 'csr_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  company?: string; // For CSR admins
}

export type OpportunityStatus = 'open' | 'filled' | 'completed';

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  location: string;
  type: 'virtual' | 'onsite';
  date: string;
  duration: string; // e.g., "2 hours"
  volunteersNeeded: number;
  volunteersRegistered: number;
  skills: string[];
  status: OpportunityStatus;
  imageUrl?: string;
}

export interface Application {
  id: string;
  opportunityId: string;
  userId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  appliedAt: string;
}

export interface ImpactStats {
  totalHours: number;
  livesImpacted: number;
  sessionsCompleted: number;
}
