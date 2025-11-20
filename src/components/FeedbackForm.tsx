import React, { useState } from 'react';
import { Star, Upload, Check } from 'lucide-react';

interface FeedbackFormProps {
    onSubmit: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [files, setFiles] = useState<string[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            // Mock file upload - just storing names
            const newFiles = Array.from(e.target.files).map(f => f.name);
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submission logic
        onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem' }}>
            <h2 className="text-xl" style={{ marginBottom: '1.5rem' }}>Share Your Experience</h2>

            {/* Rating */}
            <div style={{ marginBottom: '1.5rem' }}>
                <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Rate the Event</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="btn btn-ghost"
                            style={{
                                padding: '0.5rem',
                                color: star <= rating ? 'var(--color-warning)' : 'var(--color-border)'
                            }}
                        >
                            <Star size={24} fill={star <= rating ? 'currentColor' : 'none'} />
                        </button>
                    ))}
                </div>
            </div>

            {/* Comment */}
            <div style={{ marginBottom: '1.5rem' }}>
                <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Comments</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    placeholder="What did you enjoy? What could be improved?"
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        fontFamily: 'inherit'
                    }}
                />
            </div>

            {/* Photo Upload Mock */}
            <div style={{ marginBottom: '2rem' }}>
                <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Upload Photos</label>
                <div style={{
                    border: '2px dashed var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    backgroundColor: 'var(--color-bg)'
                }}>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                        id="file-upload"
                    />
                    <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <Upload size={24} className="text-muted" />
                        <span className="text-sm text-muted">Click to upload session photos</span>
                    </label>
                </div>
                {files.length > 0 && (
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {files.map((file, idx) => (
                            <div key={idx} className="flex-center" style={{ justifyContent: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--color-success)' }}>
                                <Check size={16} /> {file}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Feedback</button>
        </form>
    );
};

export default FeedbackForm;
