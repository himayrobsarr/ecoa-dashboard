import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
  email: string;
}

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@ecoa.co';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'changeme123';
const ADMIN_TOKEN = import.meta.env.VITE_ADMIN_TOKEN || 'super-secret-token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ecoa_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const u = { email };
      setUser(u);
      localStorage.setItem('ecoa_user', JSON.stringify(u));
      localStorage.setItem('ecoa_token', ADMIN_TOKEN);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecoa_user');
    localStorage.removeItem('ecoa_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}