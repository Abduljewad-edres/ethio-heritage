import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('heritage360_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('heritage360_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data?.user) {
            setUser(res.data.user);
            localStorage.setItem('heritage360_user', JSON.stringify(res.data.user));
          }
        } catch {
          // Token invalid
          logout();
        }
      }
      setLoading(false);
    };

    fetchMe();
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data?.token && res.data?.user) {
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('heritage360_token', res.data.token);
      localStorage.setItem('heritage360_user', JSON.stringify(res.data.user));
    }
    return res.data;
  };

  const register = async (userData) => {
    const res = await api.post('/auth/register', userData);
    if (res.data?.token && res.data?.user && res.data.user.accountStatus === 'active') {
      setToken(res.data.token);
      setUser(res.data.user);
      localStorage.setItem('heritage360_token', res.data.token);
      localStorage.setItem('heritage360_user', JSON.stringify(res.data.user));
    } else {
      setToken(null);
      setUser(null);
      localStorage.removeItem('heritage360_token');
      localStorage.removeItem('heritage360_user');
    }
    return res.data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('heritage360_token');
    localStorage.removeItem('heritage360_user');
  };

  const updateProfile = async (formData) => {
    const res = await api.patch('/users/profile', formData);
    if (res.data?.user) {
      setUser((prev) => ({ ...prev, ...res.data.user }));
      localStorage.setItem('heritage360_user', JSON.stringify({ ...user, ...res.data.user }));
    }
    return res.data;
  };

  const isAdmin = user?.role === 'admin';
  const isHistorian = user?.role === 'historian';
  const isInstitution = user?.role === 'institution';
  const isAuthenticated = Boolean(user && token && user.accountStatus === 'active');

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        isAdmin,
        isHistorian,
        isInstitution,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

