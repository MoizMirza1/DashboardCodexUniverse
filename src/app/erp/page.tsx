'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';
import { ERP_MODULES } from '@/lib/rbac';
import { useAuth } from '@/context/AuthContext';
import { ApiError, apiRequest } from '@/lib/api';

interface ErpOverview {
  tenant: {
    id: string;
    name: string;
    subscription: { plan: string; status: string } | null;
  };
  kpis: {
    monthlyOrders: number;
    grossRevenueUsd: number;
    pendingCodUsd: number;
    lowStockVariants: number;
  };
}

function ErpDashboardContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const queryTenantId = searchParams.get('tenantId');

  const [activeMod, setActiveMod] = useState('dashboard');
  const [overview, setOverview] = useState<ErpOverview | null>(null);
  const [suspendedMsg, setSuspendedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    if (user.platformRole === 'SUPER_ADMIN' && !queryTenantId && !user.tenant) return;

    const endpoint =
      user.platformRole === 'SUPER_ADMIN' && queryTenantId
        ? `/erp/overview?tenantId=${encodeURIComponent(queryTenantId)}`
        : '/erp/overview';

    apiRequest<ErpOverview>(endpoint)
      .then((data) => {
        setOverview(data);
        setSuspendedMsg(null);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.code === 'SUBSCRIPTION_SUSPENDED') {
          setSuspendedMsg(err.message);
        }
      });
  }, [user, queryTenantId]);

  const allowed = user?.tenant?.allowedModules ?? ERP_MODULES.map((m) => m.id);
  const isSuperOrOwner =
    user?.platformRole === 'SUPER_ADMIN' || user?.tenant?.role === 'TENANT_ADMIN';

  const navItems: NavItem[] = ERP_MODULES.map((m) => ({
    id: m.id,
    label: m.label,
    locked: !isSuperOrOwner && !allowed.includes(m.id),
  }));

  const currentModuleLabel = ERP_MODULES.find((m) => m.id === activeMod)?.label || 'Dashboard';
  const workspaceTitle = overview?.tenant?.name || user?.tenant?.name || 'Business OS';

  return (
    <ProtectedRoute dashboard="erp">
      <DashboardShell
        dashboard="erp"
        title={workspaceTitle}
        subtitle="Clothing & Fashion ERP"
        navItems={navItems}
        activeNav={activeMod}
        onSelectNav={setActiveMod}
      >
        {suspendedMsg ? (
          <div className="p-10 rounded-2xl bg-[var(--bg-surface)] border border-red-500/40 text-center space-y-4 max-w-xl mx-auto mt-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-red-500/15 text-red-500 text-xs font-semibold">
              Subscription Suspended
            </span>
            <h2 className="text-xl font-bold">Workspace Paused</h2>
            <p className="text-sm text-[var(--text-muted)]">{suspendedMsg}</p>
          </div>
        ) : activeMod === 'dashboard' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Monthly Orders</div>
                <div className="text-3xl font-bold mt-2">{overview?.kpis.monthlyOrders ?? 0}</div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Total Sales</div>
                <div className="text-3xl font-bold mt-2 text-[#1677FF]">
                  ${overview?.kpis.grossRevenueUsd ?? 0}
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Pending COD</div>
                <div className="text-3xl font-bold mt-2">${overview?.kpis.pendingCodUsd ?? 0}</div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Low Stock Items</div>
                <div className="text-3xl font-bold mt-2">{overview?.kpis.lowStockVariants ?? 0}</div>
              </div>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-12 text-center space-y-2">
              <h2 className="text-base font-semibold">Recent Activity</h2>
              <p className="text-sm text-[var(--text-muted)]">No orders or inventory activity recorded yet.</p>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-12 text-center space-y-2">
            <h2 className="text-base font-semibold">{currentModuleLabel}</h2>
            <p className="text-sm text-[var(--text-muted)]">No records found yet.</p>
          </div>
        )}
      </DashboardShell>
    </ProtectedRoute>
  );
}

export default function ErpDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center text-sm text-[var(--text-muted)]">
          Loading workspace...
        </div>
      }
    >
      <ErpDashboardContent />
    </Suspense>
  );
}
