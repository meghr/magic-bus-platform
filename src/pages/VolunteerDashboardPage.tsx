import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOpportunities } from '../context/OpportunityContext';
import OpportunityCard from '../components/OpportunityCard';
import CalendarView from '../components/CalendarView';
import { Clock, Heart, Award, Calendar as CalendarIcon, List } from 'lucide-react';

const VolunteerDashboardPage: React.FC = () => {
    const { user } = useAuth();
    const { opportunities, applications } = useOpportunities();
    const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

    if (!user) return <div className="container" style={{ padding: '2rem' }}>Please login to view dashboard.</div>;

    // Get opportunities the user has applied to
    const myApplications = applications.filter(app => app.userId === user.id);
    const myOpportunities = opportunities.filter(op => myApplications.some(app => app.opportunityId === op.id));

    // Calculate mock stats
    const totalHours = myOpportunities.length * 3; // Mock logic: 3 hours per event
    const livesImpacted = myOpportunities.length * 5; // Mock logic: 5 lives per event

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1 className="text-2xl">Welcome back, {user.name}!</h1>
                <p className="text-muted">Here is your volunteering impact and upcoming schedule.</p>
            </div>

            {/* Stats Row */}
            <div className="grid-cols-3" style={{ marginBottom: '3rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                        <Clock size={32} />
                    </div>
                    <div>
                        <div className="text-2xl">{totalHours}</div>
                        <div className="text-sm text-muted">Hours Volunteered</div>
                    </div>
                </div>

                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-success-bg)', borderRadius: '50%', color: 'var(--color-success)' }}>
                        <Heart size={32} />
                    </div>
                    <div>
                        <div className="text-2xl">{livesImpacted}</div>
                        <div className="text-sm text-muted">Lives Impacted</div>
                    </div>
                </div>

                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-warning-bg)', borderRadius: '50%', color: 'var(--color-warning)' }}>
                        <Award size={32} />
                    </div>
                    <div>
                        <div className="text-2xl">{myOpportunities.length}</div>
                        <div className="text-sm text-muted">Sessions Completed</div>
                    </div>
                </div>
            </div>

            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                <h2 className="text-xl">Your Upcoming Commitments</h2>
                <div className="flex-center" style={{ gap: '0.5rem', backgroundColor: 'white', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
                        style={{ padding: '0.25rem 0.5rem' }}
                    >
                        <List size={16} /> List
                    </button>
                    <button
                        onClick={() => setViewMode('calendar')}
                        className={`btn btn-sm ${viewMode === 'calendar' ? 'btn-primary' : 'btn-ghost'}`}
                        style={{ padding: '0.25rem 0.5rem' }}
                    >
                        <CalendarIcon size={16} /> Calendar
                    </button>
                </div>
            </div>

            {myOpportunities.length > 0 ? (
                <>
                    {viewMode === 'list' ? (
                        <div className="grid-cols-3">
                            {myOpportunities.map(op => (
                                <OpportunityCard key={op.id} opportunity={op} />
                            ))}
                        </div>
                    ) : (
                        <CalendarView events={myOpportunities} />
                    )}
                </>
            ) : (
                <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                    <p className="text-muted" style={{ marginBottom: '1rem' }}>You haven't signed up for any upcoming events yet.</p>
                    <a href="/opportunities" className="btn btn-primary">Browse Opportunities</a>
                </div>
            )}
        </div>
    );
};
export default VolunteerDashboardPage;
