import React from 'react';
import { Award, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CertificatePreview: React.FC = () => {
    const { user } = useAuth();
    const currentDate = new Date().toLocaleDateString();

    return (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', border: '4px double var(--color-primary-light)' }}>
            <div style={{ marginBottom: '2rem' }}>
                <Award size={48} className="text-primary" style={{ margin: '0 auto 1rem' }} />
                <h2 className="text-2xl" style={{ fontFamily: 'serif', fontStyle: 'italic', marginBottom: '0.5rem' }}>Certificate of Appreciation</h2>
                <p className="text-muted">This certificate is proudly presented to</p>
            </div>

            <h1 className="text-2xl font-bold" style={{ marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                {user?.name || 'Volunteer Name'}
            </h1>

            <p style={{ marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem', lineHeight: 1.6 }}>
                For their dedicated service and valuable contribution to the Magic Bus volunteering program. Your efforts have made a real difference.
            </p>

            <div className="flex-between" style={{ maxWidth: '300px', margin: '0 auto 2rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                <div style={{ textAlign: 'left' }}>
                    <div className="text-sm font-bold">Magic Bus Team</div>
                    <div className="text-xs text-muted">Organization</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="text-sm font-bold">{currentDate}</div>
                    <div className="text-xs text-muted">Date</div>
                </div>
            </div>

            <button className="btn btn-outline btn-sm">
                <Download size={16} /> Download PDF
            </button>
        </div>
    );
};

export default CertificatePreview;
