import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedbackForm from '../components/FeedbackForm';
import CertificatePreview from '../components/CertificatePreview';
import { ArrowLeft } from 'lucide-react';

const FeedbackPage: React.FC = () => {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: '1rem', paddingLeft: 0 }}>
                <ArrowLeft size={20} /> Back
            </button>

            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                {!isSubmitted ? (
                    <>
                        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <h1 className="text-2xl">Session Completed!</h1>
                            <p className="text-muted">Please share your feedback to generate your certificate.</p>
                        </div>
                        <FeedbackForm onSubmit={() => setIsSubmitted(true)} />
                    </>
                ) : (
                    <div style={{ animation: 'fadeIn 0.5s ease' }}>
                        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                            <h1 className="text-2xl" style={{ color: 'var(--color-success)' }}>Thank You!</h1>
                            <p className="text-muted">Here is your certificate of completion.</p>
                        </div>
                        <CertificatePreview />
                        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                            <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
                                Go to Dashboard
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeedbackPage;
