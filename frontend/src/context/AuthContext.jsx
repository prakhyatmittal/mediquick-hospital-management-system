import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, getToken, setSession } from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'patient' | 'doctor'
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) {
        setInitializing(false);
        return;
      }
      try {
        const res = await api.me();
        setUser(res.user);
        setRole(res.role);
      } catch {
        setSession(null, null);
      } finally {
        setInitializing(false);
      }
    })();
  }, []);

  const register = async ({ name, email, phone, password }) => {
    const res = await api.registerPatient({ name, email, phone, password });
    setSession(res.token, 'patient');
    setUser(res.user);
    setRole('patient');
    return res.user;
  };

  const login = async ({ email, password }) => {
    const res = await api.loginPatient({ email, password });
    setSession(res.token, 'patient');
    setUser(res.user);
    setRole('patient');
    return res.user;
  };

  const loginDoctor = async ({ email, password }) => {
    const res = await api.loginDoctor({ email, password });
    setSession(res.token, 'doctor');
    setUser(res.user);
    setRole('doctor');
    return res.user;
  };

  const logout = () => {
    setSession(null, null);
    setUser(null);
    setRole(null);
  };

  const updateProfile = async (updates) => {
    const updated = await api.updateProfile(updates);
    setUser(updated);
    return updated;
  };

  const changePassword = (payload) => api.changePassword(payload);

  const resetPassword = (payload) => api.resetPassword(payload);

  const value = useMemo(
    () => ({
      user,
      role,
      initializing,
      isAuthenticated: !!user && role === 'patient',
      isDoctor: !!user && role === 'doctor',
      register,
      login,
      loginDoctor,
      logout,
      updateProfile,
      changePassword,
      resetPassword,
    }),
    [user, role, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
