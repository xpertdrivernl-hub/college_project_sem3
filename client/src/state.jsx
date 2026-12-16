import React, { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bong-session')) || null; } catch { return null; }
  });
  const value = useMemo(() => {
    const token = session?.token || '';
    const user = session?.user ? { ...session.user, token } : null;
    return {
      user,
      token,
      signIn(next) { localStorage.setItem('bong-session', JSON.stringify(next)); setSession(next); },
      signOut() { localStorage.removeItem('bong-session'); setSession(null); },
    };
  }, [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
