import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOpportunities } from '../context/OpportunityContext';
import { Calendar, MapPin, Clock, Users, Image as ImageIcon, Type } from 'lucide-react';

const OpportunityForm: React.FC = () => {
    const navigate = useNavigate();
    const { addOpportunity } = useOpportunities();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        type: 'onsite' as 'virtual' | 'onsite',
        date: '',
        duration: '',
        volunteersNeeded: 1,
        skills: '',
        imageUrl: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addOpportunity({
            ...formData,
            skills: formData.skills.split(',').map(s => s.trim()),
        });
        navigate('/opportunities'); // Redirect to list
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="text-2xl" style={{ marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                Post New Opportunity
            </h2>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {/* Title */}
                <div>
                    <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
                    <div className="flex-center" style={{ position: 'relative' }}>
                        <Type size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="input"
                            placeholder="e.g., Weekend Mentorship Drive"
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                    <textarea
                        name="description"
                        required
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Describe the activity and impact..."
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                            fontSize: '1rem',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>

                <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    {/* Date */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Date</label>
                        <div className="flex-center" style={{ position: 'relative' }}>
                            <Calendar size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                            <input
                                type="date"
                                name="date"
                                required
                                value={formData.date}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                        </div>
                    </div>

                    {/* Duration */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Duration</label>
                        <div className="flex-center" style={{ position: 'relative' }}>
                            <Clock size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                            <input
                                type="text"
                                name="duration"
                                required
                                placeholder="e.g. 2 hours"
                                value={formData.duration}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    {/* Location */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Location</label>
                        <div className="flex-center" style={{ position: 'relative' }}>
                            <MapPin size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                            <input
                                type="text"
                                name="location"
                                required
                                placeholder="City, Area or 'Virtual'"
                                value={formData.location}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                        </div>
                    </div>

                    {/* Type */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Type</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                backgroundColor: 'white'
                            }}
                        >
                            <option value="onsite">On-site</option>
                            <option value="virtual">Virtual</option>
                        </select>
                    </div>
                </div>

                <div className="grid-cols-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    {/* Volunteers Needed */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Volunteers Needed</label>
                        <div className="flex-center" style={{ position: 'relative' }}>
                            <Users size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                            <input
                                type="number"
                                name="volunteersNeeded"
                                min="1"
                                required
                                value={formData.volunteersNeeded}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                        </div>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Image URL (Optional)</label>
                        <div className="flex-center" style={{ position: 'relative' }}>
                            <ImageIcon size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--color-text-muted)' }} />
                            <input
                                type="url"
                                name="imageUrl"
                                placeholder="https://..."
                                value={formData.imageUrl}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)'
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div>
                    <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '0.5rem' }}>Skills Required (comma separated)</label>
                    <input
                        type="text"
                        name="skills"
                        placeholder="e.g. Teaching, Coding, Sports"
                        value={formData.skills}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                    <button type="button" onClick={() => navigate(-1)} className="btn btn-ghost">Cancel</button>
                    <button type="submit" className="btn btn-primary">Post Opportunity</button>
                </div>
            </div>
        </form>
    );
};

export default OpportunityForm;
