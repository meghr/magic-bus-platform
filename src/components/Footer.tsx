import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--color-secondary)',
            color: 'white',
            padding: '3rem 0',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div className="grid-cols-3" style={{ gap: '2rem' }}>
                    <div>
                        <h3 className="text-lg" style={{ marginBottom: '1rem' }}>Magic Bus</h3>
                        <p className="text-sm" style={{ color: '#9CA3AF' }}>
                            Empowering youth through education and skill development.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold" style={{ marginBottom: '1rem', textTransform: 'uppercase' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><a href="#" className="text-sm" style={{ color: '#9CA3AF' }}>About Us</a></li>
                            <li><a href="#" className="text-sm" style={{ color: '#9CA3AF' }}>Impact</a></li>
                            <li><a href="#" className="text-sm" style={{ color: '#9CA3AF' }}>Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-sm font-bold" style={{ marginBottom: '1rem', textTransform: 'uppercase' }}>Connect</h4>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {/* Social icons placeholders */}
                            <div style={{ width: 24, height: 24, backgroundColor: '#374151', borderRadius: '50%' }}></div>
                            <div style={{ width: 24, height: 24, backgroundColor: '#374151', borderRadius: '50%' }}></div>
                            <div style={{ width: 24, height: 24, backgroundColor: '#374151', borderRadius: '50%' }}></div>
                        </div>
                    </div>
                </div>
                <div style={{
                    borderTop: '1px solid #374151',
                    marginTop: '3rem',
                    paddingTop: '1.5rem',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    color: '#9CA3AF'
                }}>
                    © 2023 Magic Bus India Foundation. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
