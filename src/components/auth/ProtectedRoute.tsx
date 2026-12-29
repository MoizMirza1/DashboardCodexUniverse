'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { canAccessDashboard, DashboardKey } from '@/lib/rbac';

interface ProtectedRouteProps {
  dashboard: DashboardKey;
  children: React.ReactNode;
}

export function ProtectedRoute({ dashboard, children }: ProtectedRouteProps) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const portalLoginPath =
    dashboard === 'super-admin'
      ? '/super-admin/login'
      : dashboard === 'erp'
      ? '/erp/login'
      : '/community/login';

  useEffect(() => {
    if (!loading && !user) {
      router.replace(portalLoginPath);
    }
  }, [loading, user, router, portalLoginPath]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center text-sm text-[var(--text-muted)]">
        Verifying Codex Universe session...
      </div>
    );
  }

  if (!user) return null;

  if (!canAccessDashboard(user, dashboard)) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="px-3 py-1 rounded-full bg-red-500/15 text-red-500 border border-red-500/30 text-xs font-semibold">
          403 · RBAC Access Restricted
        </div>
        <h1 className="text-xl font-bold text-[var(--text-main)]">You do not have access to this dashboard</h1>
        <p className="text-sm text-[var(--text-muted)] max-w-md">
          Signed in as <strong className="text-[var(--text-main)]">{user.email}</strong> ({user.platformRole}).
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => router.push(user.redirectTo || '/login')}
            className="px-4 py-2 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db]"
          >
            Go to My Dashboard
          </button>
          <button
            onClick={() => logout(portalLoginPath)}
            className="px-4 py-2 rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface)] text-xs font-semibold hover:bg-[var(--bg-hover)]"
          >
            Switch Account
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
