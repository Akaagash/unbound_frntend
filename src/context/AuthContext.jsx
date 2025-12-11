import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiKey, setApiKey] = useState(localStorage.getItem('apiKey'));

  useEffect(() => {
    const verifyUser = async () => {
      if (apiKey) {
        try {
          const response = await authAPI.getCurrentUser();
          setUser(response.data.data);
        } catch (error) {
          console.error('Failed to verify user:', error);
          localStorage.removeItem('apiKey');
          setApiKey(null);
        }
      }
      setLoading(false);
    };

    verifyUser();
  }, [apiKey]);

  const login = async (key) => {
    try {
      const response = await authAPI.verifyApiKey(key);
      setUser(response.data.data);
      setApiKey(key);
      localStorage.setItem('apiKey', key);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Invalid API key' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    setApiKey(null);
    localStorage.removeItem('apiKey');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin' || user?.isAdmin === true
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
