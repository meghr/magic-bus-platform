import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOpportunities } from '../context/OpportunityContext';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Clock, Users, CheckCircle, ArrowLeft } from 'lucide-react';

const OpportunityDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { opportunities, registerForOpportunity, hasApplied } = useOpportunities();
    const { user } = useAuth();

    const opportunity = opportunities.find(op => op.id === id);
    const isApplied = id ? hasApplied(id) : false;

    if (!opportunity) {
        return <div className="container" style={{ padding: '4rem' }}>Opportunity not found</div>;
    }

    const handleApply = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (id) {
            registerForOpportunity(id);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: '1rem', paddingLeft: 0 }}>
                <ArrowLeft size={20} /> Back to Opportunities
            </button>

            <div className="card" style={{ overflow: 'hidden' }}>
                <div style={{ height: '300px', position: 'relative' }}>
                    <img
                        src={opportunity.imageUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000'}
                        alt={opportunity.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                        padding: '2rem',
                        color: 'white'
                    }}>
                        <h1 className="text-2xl" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{opportunity.title}</h1>
                        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '1.125rem' }}>
                            <div className="flex-center" style={{ gap: '0.5rem' }}>
                                <MapPin size={20} /> {opportunity.location}
                            </div>
                            <div className="flex-center" style={{ gap: '0.5rem' }}>
                                <Calendar size={20} /> {new Date(opportunity.date).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
                    <div>
                        <h2 className="text-xl" style={{ marginBottom: '1rem' }}>About this Opportunity</h2>
                        <p className="text-muted" style={{ marginBottom: '2rem', lineHeight: 1.7 }}>
                            {opportunity.description}
                        </p>

                        <h3 className="text-lg" style={{ marginBottom: '1rem' }}>Skills Required</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                            {opportunity.skills.map(skill => (
                                <span key={skill} className="badge badge-info" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div style={{ backgroundColor: 'var(--color-bg)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', height: 'fit-content' }}>
                        <h3 className="text-lg" style={{ marginBottom: '1.5rem' }}>Event Details</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <Clock className="text-primary" />
                                <div>
                                    <div className="font-bold">Duration</div>
                                    <div className="text-sm text-muted">{opportunity.duration}</div>
                                </div>
                            </div>
                            <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                                <Users className="text-primary" />
                                <div>
                                    <div className="font-bold">Volunteers</div>
                                    <div className="text-sm text-muted">{opportunity.volunteersRegistered} / {opportunity.volunteersNeeded} filled</div>
                                </div>
                            </div>
                        </div>

                        {isApplied ? (
                            <div style={{
                                backgroundColor: 'var(--color-success-bg)',
                                color: 'var(--color-success)',
                                padding: '1rem',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'center',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}>
                                <CheckCircle size={20} /> You are Registered!
                            </div>
                        ) : (
                            <button
                                onClick={handleApply}
                                disabled={opportunity.status === 'filled'}
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}
                            >
                                {opportunity.status === 'filled' ? 'Opportunity Filled' : 'Volunteer Now'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OpportunityDetailPage;
