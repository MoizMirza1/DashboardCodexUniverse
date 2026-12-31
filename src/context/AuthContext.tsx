'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AuthUser } from '@/types/auth';
import { apiRequest } from '@/lib/api';

export type AuthPortal = 'admin' | 'business' | 'community';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string, portal?: AuthPortal) => Promise<void>;
  logout: (redirectPath?: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshUser = useCallback(async () => {
    try {
      const profile = await apiRequest<AuthUser>('/auth/me');
      setUser(profile);
    } catch {
      setUser(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('codex_token');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email: string, password: string, portal?: AuthPortal) => {
    const result = await apiRequest<{
      token: string;
      ssoCode?: string | null;
      redirectTo: string;
      user: AuthUser;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, ...(portal ? { portal } : {}) }),
    });

    localStorage.setItem('codex_token', result.token);
    setUser(result.user);

    // Cross-domain SSO handoff using URL hash fragment (#code=) so the single-use code is never logged by servers/referrers
    if (result.redirectTo === '/erp') {
      const erpBase = process.env.NEXT_PUBLIC_ERP_URL || 'http://localhost:3001';
      window.location.href = result.ssoCode
        ? `${erpBase}/sso#code=${encodeURIComponent(result.ssoCode)}`
        : erpBase;
      return;
    }
    if (result.redirectTo === '/community') {
      const commBase = process.env.NEXT_PUBLIC_COMMUNITY_URL || 'http://localhost:3002';
      window.location.href = result.ssoCode
        ? `${commBase}/sso#code=${encodeURIComponent(result.ssoCode)}`
        : commBase;
      return;
    }

    router.push(result.redirectTo);
  };

  const logout = async (redirectPath = '/login') => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem('codex_token');
    setUser(null);
    router.push(redirectPath);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
