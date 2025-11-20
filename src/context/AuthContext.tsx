import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types';

interface AuthContextType {
    user: User | null;
    login: (role: UserRole) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const login = (role: UserRole) => {
        // Mock login logic
        const mockUser: User = {
            id: role === 'admin' ? 'admin-1' : role === 'csr_admin' ? 'csr-1' : 'volunteer-1', // Fixed IDs for persistence
            name: role === 'admin' ? 'Magic Bus Admin' : role === 'csr_admin' ? 'CSR Lead' : 'John Doe',
            email: 'user@example.com',
            role: role,
            avatar: 'https://ui-avatars.com/api/?name=User&background=random',
            company: role === 'csr_admin' ? 'Tech Corp' : undefined,
        };
        setUser(mockUser);
        localStorage.setItem('user', JSON.stringify(mockUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
