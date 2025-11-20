import React from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Opportunity } from '../types';

interface OpportunityCardProps {
    opportunity: Opportunity;
    isAdmin?: boolean;
}

const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity, isAdmin }) => {
    const statusColors = {
        open: 'badge-success',
        filled: 'badge-warning',
        completed: 'badge-info',
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ position: 'relative', height: '200px' }}>
                <img
                    src={opportunity.imageUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000'}
                    alt={opportunity.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                    <span className={`badge ${statusColors[opportunity.status]}`}>
                        {opportunity.status}
                    </span>
                </div>
            </div>

            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 className="text-xl" style={{ marginBottom: '0.5rem' }}>{opportunity.title}</h3>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    <div className="flex-center" style={{ gap: '0.25rem' }}>
                        <MapPin size={16} />
                        <span>{opportunity.location}</span>
                    </div>
                    <div className="flex-center" style={{ gap: '0.25rem' }}>
                        <Calendar size={16} />
                        <span>{new Date(opportunity.date).toLocaleDateString()}</span>
                    </div>
                </div>

                <p className="text-muted" style={{ marginBottom: '1.5rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {opportunity.description}
                </p>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                    <div className="flex-center" style={{ gap: '0.5rem', backgroundColor: 'var(--color-bg)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                        <Clock size={16} className="text-primary" />
                        <span>{opportunity.duration}</span>
                    </div>
                    <div className="flex-center" style={{ gap: '0.5rem', backgroundColor: 'var(--color-bg)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                        <Users size={16} className="text-primary" />
                        <span>{opportunity.volunteersRegistered} / {opportunity.volunteersNeeded} Vol.</span>
                    </div>
                </div>

                <div style={{ marginTop: 'auto' }}>
                    {isAdmin ? (
                        <Link to={`/admin/opportunity/${opportunity.id}`} className="btn btn-outline" style={{ width: '100%' }}>
                            Manage Opportunity
                        </Link>
                    ) : (
                        <Link to={`/opportunity/${opportunity.id}`} className="btn btn-primary" style={{ width: '100%' }}>
                            View Details <ArrowRight size={16} />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OpportunityCard;
