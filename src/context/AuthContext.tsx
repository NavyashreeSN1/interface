import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (userData: Omit<User, 'id'>) => void;
  signup: (userData: Omit<User, 'id'>) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user data from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // MOCK LOGIN: Replace with actual API call
  const login = (userData: Omit<User, 'id' | 'role'> & { role: UserRole }) => {
    // In a real app, you would send userData.email and password to your backend
    // POST /api/auth/login
    // const response = await fetch('/api/auth/login', { method: 'POST', ... });
    // const { token, user } = await response.json();
    
    // Mocking the response
    const mockUser: User = { id: 'mock-id-123', ...userData };
    const mockToken = 'mock-jwt-token';

    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setToken(mockToken);
    setUser(mockUser);
  };
  
  // MOCK SIGNUP: Replace with actual API call
  const signup = (userData: Omit<User, 'id'>) => {
    // In a real app, you would send user data to your backend
    // POST /api/auth/signup
    // await fetch('/api/auth/signup', { method: 'POST', body: JSON.stringify(userData), ... });
    
    // After successful signup, we'll log the user in directly
    login(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, isLoading }}>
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
