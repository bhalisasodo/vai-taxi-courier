import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

// Mock staff credentials for Sprint 1 pilot
const MOCK_USERS = [
  { id: 'STF-001', password: 'vai123', name: 'Thabo Nkosi',    role: 'Clerk',   office: 'Cape Town Rank' },
  { id: 'STF-002', password: 'vai123', name: 'Lindiwe Dlamini', role: 'Manager', office: 'Cape Town Rank' },
  { id: 'STF-003', password: 'vai123', name: 'Sipho Zulu',      role: 'Clerk',   office: 'Durban Rank'    },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('vai_pms_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (staffId, password) => {
    setLoading(true);
    setError(null);
    // Simulate async auth call
    await new Promise(r => setTimeout(r, 600));
    const found = MOCK_USERS.find(
      u => u.id.toLowerCase() === staffId.trim().toLowerCase() && u.password === password
    );
    if (found) {
      const sessionUser = { id: found.id, name: found.name, role: found.role, office: found.office };
      sessionStorage.setItem('vai_pms_user', JSON.stringify(sessionUser));
      setUser(sessionUser);
      setLoading(false);
      return true;
    } else {
      setError('Invalid Staff ID or password. Please try again.');
      setLoading(false);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('vai_pms_user');
    setUser(null);
    setError(null);
  }, []);

  const isManager = user?.role === 'Manager';

  return (
    <AuthContext.Provider value={{ user, login, logout, error, loading, isManager }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
