import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('greencsjmu_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('greencsjmu_token') || null;
  });

  const [loading, setLoading] = useState(false);

  const loginUser = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('greencsjmu_user', JSON.stringify(userData));
    localStorage.setItem('greencsjmu_token', authToken);
  };

  const logoutUser = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('greencsjmu_user');
    localStorage.removeItem('greencsjmu_token');
  };

  const updateUserPoints = (newPoints) => {
    if (user) {
      const updated = { ...user, greenPoints: (user.greenPoints || 0) + newPoints };
      setUser(updated);
      localStorage.setItem('greencsjmu_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        isAdmin: user?.role === 'admin',
        loginUser,
        logoutUser,
        updateUserPoints
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
