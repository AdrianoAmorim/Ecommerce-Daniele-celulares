import React, { createContext, useContext, useState } from 'react';
import { User } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  updateProfile: (data: Partial<Omit<User, 'id' | 'email' | 'role'>>) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('daniele-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (token: string, userData: User) => {
    localStorage.setItem('daniele-token', token);
    localStorage.setItem('daniele-user', JSON.stringify(userData));
    setUser(userData);
  };

  const updateProfile = async (data: Partial<Omit<User, 'id' | 'email' | 'role'>>) => {
    const updated = await api.put<User>('/api/users/me', data);
    localStorage.setItem('daniele-user', JSON.stringify(updated));
    setUser(updated);
  };

  const logout = () => {
    localStorage.removeItem('daniele-token');
    localStorage.removeItem('daniele-user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
