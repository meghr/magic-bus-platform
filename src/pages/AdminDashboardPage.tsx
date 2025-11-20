import React from 'react';
import { Link } from 'react-router-dom';
import { useOpportunities } from '../context/OpportunityContext';
import { Plus, Users, Clock, CheckCircle } from 'lucide-react';
import OpportunityCard from '../components/OpportunityCard';
import ImpactCharts from '../components/ImpactCharts';

const AdminDashboardPage: React.FC = () => {
    const { opportunities } = useOpportunities();

    // Mock Stats
    const totalVolunteers = opportunities.reduce((acc, op) => acc + op.volunteersRegistered, 0);
    const activeEvents = opportunities.filter(op => op.status === 'open').length;
    const completedEvents = opportunities.filter(op => op.status === 'completed').length;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="text-2xl">Admin Dashboard</h1>
                    <p className="text-muted">Manage volunteering opportunities and track status.</p>
                </div>
                <Link to="/admin/post" className="btn btn-primary">
                    <Plus size={20} /> Post New Opportunity
                </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-info-bg)', borderRadius: '50%', color: 'var(--color-info)' }}>
                        <Users size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{totalVolunteers}</div>
                        <div className="text-sm text-muted">Total Volunteers</div>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-success-bg)', borderRadius: '50%', color: 'var(--color-success)' }}>
                        <Clock size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{activeEvents}</div>
                        <div className="text-sm text-muted">Active Events</div>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--color-warning-bg)', borderRadius: '50%', color: 'var(--color-warning)' }}>
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <div className="text-2xl font-bold">{completedEvents}</div>
                        <div className="text-sm text-muted">Completed Events</div>
                    </div>
                </div>
            </div>

            <ImpactCharts />

            <h2 className="text-xl" style={{ margin: '3rem 0 1.5rem' }}>Recent Opportunities</h2>
            <div className="grid-cols-3">
                {opportunities.map(op => (
                    <OpportunityCard key={op.id} opportunity={op} isAdmin={true} />
                ))}
            </div>
        </div>
    );
};

export default AdminDashboardPage;
