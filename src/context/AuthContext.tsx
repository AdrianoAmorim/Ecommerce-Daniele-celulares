import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string, phone?: string, address?: User['address']) => void;
  updateProfile: (data: Partial<Omit<User, 'id' | 'email' | 'role'>>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('daniele-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email: string, name?: string, phone?: string, address?: User['address']) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || email.split('@')[0],
      email,
      phone,
      address,
      role: 'customer',
    };
    setUser(newUser);
    localStorage.setItem('daniele-user', JSON.stringify(newUser));
  };

  const updateProfile = (data: Partial<Omit<User, 'id' | 'email' | 'role'>>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    localStorage.setItem('daniele-user', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('daniele-user');
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, updateProfile, logout }}>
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
