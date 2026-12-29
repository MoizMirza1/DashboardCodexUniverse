'use client';

import React, { useEffect, useState } from 'react';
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

export default function ErpDashboardPage() {
  const { user } = useAuth();
  const [activeMod, setActiveMod] = useState('dashboard');
  const [overview, setOverview] = useState<ErpOverview | null>(null);
  const [suspendedMsg, setSuspendedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    if (user.platformRole === 'SUPER_ADMIN' && !user.tenant) return;

    apiRequest<ErpOverview>('/erp/overview')
      .then((data) => {
        setOverview(data);
        setSuspendedMsg(null);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.code === 'SUBSCRIPTION_SUSPENDED') {
          setSuspendedMsg(err.message);
        }
      });
  }, [user]);

  const allowed = user?.tenant?.allowedModules ?? ERP_MODULES.map((m) => m.id);
  const isSuperOrOwner =
    user?.platformRole === 'SUPER_ADMIN' || user?.tenant?.role === 'TENANT_ADMIN';

  const navItems: NavItem[] = ERP_MODULES.map((m) => ({
    id: m.id,
    label: m.label,
    locked: !isSuperOrOwner && !allowed.includes(m.id),
  }));

  return (
    <ProtectedRoute dashboard="erp">
      <DashboardShell
        dashboard="erp"
        title={user?.tenant?.name || 'Codex Business OS (Clothing ERP)'}
        subtitle="Isolated multi-tenant Clothing & Fashion ERP workspace."
        navItems={navItems}
        activeNav={activeMod}
        onSelectNav={setActiveMod}
      >
        {suspendedMsg ? (
          <div className="p-10 rounded-2xl bg-[var(--bg-surface)] border border-red-500/40 text-center space-y-4 max-w-xl mx-auto mt-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-red-500/15 text-red-500 text-xs font-semibold">
              Subscription Suspended
            </span>
            <h2 className="text-xl font-bold">Workspace Temporarily Locked</h2>
            <p className="text-sm text-[var(--text-muted)]">{suspendedMsg}</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Monthly Orders</div>
                <div className="text-3xl font-bold mt-2">{overview?.kpis.monthlyOrders ?? 148}</div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Gross Sales</div>
                <div className="text-3xl font-bold mt-2 text-[#1677FF]">
                  ${overview?.kpis.grossRevenueUsd ?? 5420}
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Pending COD</div>
                <div className="text-3xl font-bold mt-2">${overview?.kpis.pendingCodUsd ?? 1280}</div>
              </div>
              <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Low Stock Variants</div>
                <div className="text-3xl font-bold mt-2">{overview?.kpis.lowStockVariants ?? 4}</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold uppercase tracking-wide text-[#1677FF]">
                  Active Module: {ERP_MODULES.find((m) => m.id === activeMod)?.label}
                </h2>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-main)] text-[var(--text-muted)]">
                  tenant_id: {user?.tenant?.id || 'SUPER_ADMIN_PREVIEW'}
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)]">
                RBAC &amp; multi-tenant isolation are active. Phase 2 will plug live Clothing &amp; Fashion CRUD tables directly into this module shell.
              </p>
            </div>
          </div>
        )}
      </DashboardShell>
    </ProtectedRoute>
  );
}
