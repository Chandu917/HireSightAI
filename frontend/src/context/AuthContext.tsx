import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id?: string;
    email: string;
    full_name?: string;
    target_role?: string;
    experience_level?: string;
    linkedin?: string;
    created_at?: string;
}


interface AuthContextType {
    user: User | null;
    login: (token: string, userData: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Synchronous init from localStorage: refresh/new tab stays signed in
    // with no flash of landing/auth page.
    const readStored = (): User | null => {
        try {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');
            if (!token || !storedUser) return null;
            const parsed = JSON.parse(storedUser);
            return parsed && parsed.email ? parsed : null;
        } catch { return null; }
    };
    const [user, setUser] = useState<User | null>(readStored);

    useEffect(() => {
        // Cross-tab sync: login/logout in another tab applies here too.
        const onStorage = (e: StorageEvent) => {
            if (e.key === 'token' || e.key === 'user' || e.key === null) setUser(readStored());
        };
        const onAuthCleared = () => setUser(null);
        window.addEventListener('storage', onStorage);
        window.addEventListener('hs-auth-cleared', onAuthCleared);
        return () => {
            window.removeEventListener('storage', onStorage);
            window.removeEventListener('hs-auth-cleared', onAuthCleared);
        };
    }, []);

    const login = (token: string, userData: User) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
