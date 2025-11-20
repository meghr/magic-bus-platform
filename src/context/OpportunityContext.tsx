import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Opportunity, Application } from '../types';
import { useAuth } from './AuthContext';

interface OpportunityContextType {
    opportunities: Opportunity[];
    applications: Application[];
    addOpportunity: (opportunity: Omit<Opportunity, 'id' | 'volunteersRegistered' | 'status'>) => void;
    registerForOpportunity: (opportunityId: string) => void;
    cancelRegistration: (opportunityId: string) => void;
    hasApplied: (opportunityId: string) => boolean;
}

const initialOpportunities: Opportunity[] = [
    {
        id: '1',
        title: 'Mentorship Session for Youth',
        description: 'Guide young adults on career paths and interview skills. You will be paired with 2-3 students to review their resumes and conduct mock interviews.',
        location: 'Mumbai, Andheri Center',
        type: 'onsite',
        date: '2023-11-25',
        duration: '3 hours',
        volunteersNeeded: 5,
        volunteersRegistered: 2,
        skills: ['Mentoring', 'Communication'],
        status: 'open',
        imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: '2',
        title: 'Virtual English Teaching',
        description: 'Teach basic English grammar and conversation skills via Zoom. Materials will be provided.',
        location: 'Virtual',
        type: 'virtual',
        date: '2023-11-28',
        duration: '1 hour',
        volunteersNeeded: 10,
        volunteersRegistered: 8,
        skills: ['Teaching', 'English'],
        status: 'open',
        imageUrl: 'https://images.unsplash.com/photo-1577896334614-501d260d4ec3?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: '3',
        title: 'Sports Day Volunteer',
        description: 'Help organize and manage sports activities for children. Roles include refereeing, scorekeeping, and crowd control.',
        location: 'Delhi, Vasant Kunj',
        type: 'onsite',
        date: '2023-12-02',
        duration: '4 hours',
        volunteersNeeded: 20,
        volunteersRegistered: 20,
        skills: ['Sports', 'Event Management'],
        status: 'filled',
        imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1000',
    },
];

const OpportunityContext = createContext<OpportunityContextType | undefined>(undefined);

export const OpportunityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth();

    // Initialize from LocalStorage or use defaults
    const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
        const saved = localStorage.getItem('opportunities');
        return saved ? JSON.parse(saved) : initialOpportunities;
    });

    const [applications, setApplications] = useState<Application[]>(() => {
        const saved = localStorage.getItem('applications');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to LocalStorage whenever state changes
    React.useEffect(() => {
        localStorage.setItem('opportunities', JSON.stringify(opportunities));
    }, [opportunities]);

    React.useEffect(() => {
        localStorage.setItem('applications', JSON.stringify(applications));
    }, [applications]);

    const addOpportunity = (newOp: Omit<Opportunity, 'id' | 'volunteersRegistered' | 'status'>) => {
        const opportunity: Opportunity = {
            ...newOp,
            id: Math.random().toString(36).substr(2, 9),
            volunteersRegistered: 0,
            status: 'open',
        };
        setOpportunities(prev => [...prev, opportunity]);
    };

    const registerForOpportunity = (opportunityId: string) => {
        if (!user) return;

        // Check if already applied
        if (applications.some(app => app.opportunityId === opportunityId && app.userId === user.id)) {
            return;
        }

        // Add application
        const newApplication: Application = {
            id: Math.random().toString(36).substr(2, 9),
            opportunityId,
            userId: user.id,
            status: 'approved', // Auto-approve for demo
            appliedAt: new Date().toISOString(),
        };
        setApplications(prev => [...prev, newApplication]);

        // Update volunteer count
        setOpportunities(prev => prev.map(op => {
            if (op.id === opportunityId && op.volunteersRegistered < op.volunteersNeeded) {
                const newCount = op.volunteersRegistered + 1;
                return {
                    ...op,
                    volunteersRegistered: newCount,
                    status: newCount >= op.volunteersNeeded ? 'filled' : 'open'
                };
            }
            return op;
        }));
    };

    const cancelRegistration = (opportunityId: string) => {
        if (!user) return;

        setApplications(prev => prev.filter(app => !(app.opportunityId === opportunityId && app.userId === user.id)));

        setOpportunities(prev => prev.map(op => {
            if (op.id === opportunityId) {
                return {
                    ...op,
                    volunteersRegistered: Math.max(0, op.volunteersRegistered - 1),
                    status: 'open'
                };
            }
            return op;
        }));
    };

    const hasApplied = (opportunityId: string) => {
        if (!user) return false;
        return applications.some(app => app.opportunityId === opportunityId && app.userId === user.id);
    };

    return (
        <OpportunityContext.Provider value={{
            opportunities,
            applications,
            addOpportunity,
            registerForOpportunity,
            cancelRegistration,
            hasApplied
        }}>
            {children}
        </OpportunityContext.Provider>
    );
};

export const useOpportunities = () => {
    const context = useContext(OpportunityContext);
    if (context === undefined) {
        throw new Error('useOpportunities must be used within an OpportunityProvider');
    }
    return context;
};
