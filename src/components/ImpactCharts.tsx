import React from 'react';
import { BarChart, PieChart } from 'lucide-react';

const ImpactCharts: React.FC = () => {
    // Mock Data
    const skillsData = [
        { label: 'Mentoring', value: 45, color: 'var(--color-primary)' },
        { label: 'Teaching', value: 30, color: 'var(--color-info)' },
        { label: 'Sports', value: 15, color: 'var(--color-success)' },
        { label: 'Events', value: 10, color: 'var(--color-warning)' },
    ];

    return (
        <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>

            {/* Skills Distribution Chart */}
            <div className="card" style={{ padding: '1.5rem' }}>
                <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                    <h3 className="text-lg font-bold flex-center" style={{ gap: '0.5rem' }}>
                        <PieChart size={20} /> Skills Distribution
                    </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {skillsData.map(item => (
                        <div key={item.label}>
                            <div className="flex-between" style={{ marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                                <span>{item.label}</span>
                                <span className="font-bold">{item.value}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                                <div style={{ width: `${item.value}%`, height: '100%', backgroundColor: item.color }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Monthly Activity Chart (Mock Bar Chart) */}
            <div className="card" style={{ padding: '1.5rem' }}>
                <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                    <h3 className="text-lg font-bold flex-center" style={{ gap: '0.5rem' }}>
                        <BarChart size={20} /> Monthly Activity
                    </h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '200px', paddingTop: '1rem' }}>
                    {[60, 80, 45, 90, 75, 100].map((height, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
                            <div style={{
                                width: '30px',
                                height: `${height}%`,
                                backgroundColor: 'var(--color-primary)',
                                opacity: 0.8,
                                borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
                                transition: 'height 0.5s ease'
                            }}></div>
                            <span className="text-xs text-muted">
                                {['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][i]}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default ImpactCharts;
