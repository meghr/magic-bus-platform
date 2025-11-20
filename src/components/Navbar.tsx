import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar" style={{
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            position: 'sticky',
            top: 0,
            zIndex: 50
        }}>
            <div className="container flex-between" style={{ height: '4rem' }}>
                <Link to="/" className="flex-center" style={{ gap: '0.5rem' }}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: 'var(--color-primary)',
                        borderRadius: 'var(--radius-sm)'
                    }}></div>
                    <span className="text-xl" style={{ color: 'var(--color-primary)' }}>Magic Bus</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/opportunities" className="text-sm font-medium hover:text-primary">Opportunities</Link>
                    {user && <Link to="/dashboard" className="text-sm font-medium hover:text-primary">Dashboard</Link>}

                    {user ? (
                        <div className="flex-center" style={{ gap: '1rem' }}>
                            <span className="text-sm text-muted">Hi, {user.name}</span>
                            <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="btn btn-primary">Login</Link>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle btn btn-ghost"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{ display: 'none' }} // Hidden on desktop via CSS media query usually, but here inline for simplicity or need media query in index.css
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown - simplified for now */}
            {isMenuOpen && (
                <div style={{
                    padding: '1rem',
                    borderTop: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Link to="/opportunities" onClick={() => setIsMenuOpen(false)}>Opportunities</Link>
                        {user && <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
                        {user ? (
                            <button onClick={handleLogout} style={{ textAlign: 'left' }}>Logout</button>
                        ) : (
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
