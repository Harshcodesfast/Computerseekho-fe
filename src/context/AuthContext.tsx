import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  staffName: string;
  username: string;
}

interface AuthContextType {
  auth: AuthState;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>(() => {
    const stored = sessionStorage.getItem('vita_auth');
    if (stored) return JSON.parse(stored);
    return { isAuthenticated: false, staffName: '', username: '' };
  });

  // Hardcoded credentials — in production, this would call the backend auth API
  const login = (username: string, password: string): boolean => {
    if (username === 'test' && password === 'test123') {
      const state = { isAuthenticated: true, staffName: 'Admin User', username: 'admin' };
      setAuth(state);
      sessionStorage.setItem('vita_auth', JSON.stringify(state));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuth({ isAuthenticated: false, staffName: '', username: '' });
    sessionStorage.removeItem('vita_auth');
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
