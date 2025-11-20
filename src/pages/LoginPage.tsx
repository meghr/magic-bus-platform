import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Shield, Briefcase } from 'lucide-react';

const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role: 'admin' | 'volunteer' | 'csr_admin') => {
        login(role);
        if (role === 'admin') {
            navigate('/admin/dashboard');
        } else {
            navigate('/opportunities');
        }
    };

    return (
        <div className="container flex-center" style={{ minHeight: '80vh' }}>
            <div className="card" style={{ padding: '3rem', maxWidth: '500px', width: '100%', textAlign: 'center' }}>
                <h1 className="text-2xl" style={{ marginBottom: '1rem' }}>Welcome Back</h1>
                <p className="text-muted" style={{ marginBottom: '2rem' }}>Select a role to login (Mock Auth)</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button
                        onClick={() => handleLogin('volunteer')}
                        className="btn btn-outline"
                        style={{ padding: '1rem', justifyContent: 'flex-start' }}
                    >
                        <User size={24} className="text-primary" />
                        <div style={{ textAlign: 'left' }}>
                            <div className="font-bold">Volunteer</div>
                            <div className="text-sm text-muted">Browse and apply for opportunities</div>
                        </div>
                    </button>

                    <button
                        onClick={() => handleLogin('admin')}
                        className="btn btn-outline"
                        style={{ padding: '1rem', justifyContent: 'flex-start' }}
                    >
                        <Shield size={24} className="text-primary" />
                        <div style={{ textAlign: 'left' }}>
                            <div className="font-bold">Magic Bus Admin</div>
                            <div className="text-sm text-muted">Post opportunities and manage platform</div>
                        </div>
                    </button>

                    <button
                        onClick={() => handleLogin('csr_admin')}
                        className="btn btn-outline"
                        style={{ padding: '1rem', justifyContent: 'flex-start' }}
                    >
                        <Briefcase size={24} className="text-primary" />
                        <div style={{ textAlign: 'left' }}>
                            <div className="font-bold">CSR Partner</div>
                            <div className="text-sm text-muted">Track impact and manage employee engagement</div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
