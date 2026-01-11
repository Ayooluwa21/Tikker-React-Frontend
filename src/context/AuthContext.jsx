import React, { createContext, useContext, useEffect, useState } from 'react';
import { parseJwt } from '../utils/jwt';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => (token ? parseJwt(token) : null));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      setUser(parseJwt(token));
    } else {
      localStorage.removeItem('token');
      setUser(null);
    }
  }, [token]);

  const login = async (credentials) => {
    const res = await authService.login(credentials);
    if (res?.token) {
      setToken(res.token);
    }
    return res;
  };

  const register = async (payload) => {
    const res = await authService.register(payload);
    if (res?.token) {
      setToken(res.token);
    }
    return res;
  };

  const logout = () => setToken(null);

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated: !!token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
