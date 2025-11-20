import React, { useState } from 'react';
import { useOpportunities } from '../context/OpportunityContext';
import OpportunityCard from '../components/OpportunityCard';
import { Search, Filter } from 'lucide-react';

const OpportunitiesPage: React.FC = () => {
    const { opportunities } = useOpportunities();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredOpportunities = opportunities.filter(op => {
        const matchesSearch = op.title.toLowerCase().includes(search.toLowerCase()) ||
            op.location.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || op.type === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 className="text-2xl" style={{ marginBottom: '0.5rem' }}>Explore Opportunities</h1>
                <p className="text-muted">Find a cause that moves you and make a difference today.</p>
            </div>

            {/* Search and Filter Bar */}
            <div className="card" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="flex-center" style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
                    <Search size={20} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search by title or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.75rem 1rem 0.75rem 2.5rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)'
                        }}
                    />
                </div>

                <div className="flex-center" style={{ gap: '0.5rem' }}>
                    <Filter size={20} className="text-muted" />
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                            backgroundColor: 'white',
                            minWidth: '150px'
                        }}
                    >
                        <option value="all">All Types</option>
                        <option value="onsite">On-site</option>
                        <option value="virtual">Virtual</option>
                    </select>
                </div>
            </div>

            {filteredOpportunities.length > 0 ? (
                <div className="grid-cols-3">
                    {filteredOpportunities.map(op => (
                        <OpportunityCard key={op.id} opportunity={op} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-muted)' }}>
                    <p>No opportunities found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default OpportunitiesPage;
