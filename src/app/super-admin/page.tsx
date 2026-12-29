'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

interface SuperAdminData {
  kpis: {
    totalTenants: number;
    activeTenants: number;
    monthlyMrrUsd: number;
    studioProjectsCount: number;
    totalUsers: number;
  };
  tenants: Array<{
    id: string;
    name: string;
    slug: string;
    contactEmail: string;
    subscription: {
      plan: string;
      status: string;
      monthlyPriceUsd: number;
    } | null;
  }>;
  studioProjects: Array<{
    id: string;
    clientName: string;
    projectTitle: string;
    source: string;
    assignedTo: string;
    status: string;
    budgetUsd: number;
  }>;
}

export default function SuperAdminPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.platformRole === 'SUPER_ADMIN';

  const [activeNav, setActiveNav] = useState('tenants');
  const [data, setData] = useState<SuperAdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [brandName, setBrandName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchOverview = useCallback(async () => {
    try {
      const res = await apiRequest<SuperAdminData>('/super-admin/overview');
      setData(res);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load Super Admin data');
    }
  }, []);

  useEffect(() => {
    if (user) fetchOverview();
  }, [user, fetchOverview]);

  const handleToggleStatus = async (tenantId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await apiRequest(`/super-admin/tenants/${tenantId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus }),
    });
    fetchOverview();
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await apiRequest('/super-admin/tenants', {
        method: 'POST',
        body: JSON.stringify({
          brandName,
          ownerName,
          ownerEmail,
          plan: 'MONTHLY',
          monthlyPriceUsd: 59,
        }),
      });
      setBrandName('');
      setOwnerName('');
      setOwnerEmail('');
      setShowModal(false);
      fetchOverview();
    } finally {
      setCreating(false);
    }
  };

  const navItems: NavItem[] = [
    { id: 'tenants', label: 'Business OS Tenants', locked: !isSuperAdmin, badge: String(data?.kpis.totalTenants ?? 0) },
    { id: 'studio', label: 'Codex Studio Projects', badge: String(data?.kpis.studioProjectsCount ?? 0) },
    { id: 'community', label: 'Community Governance', locked: !isSuperAdmin, badge: 'Phase 3' },
  ];

  return (
    <ProtectedRoute dashboard="super-admin">
      <DashboardShell
        dashboard="super-admin"
        title="Codex Universe Super Admin"
        subtitle="Parental control plane managing Business OS tenants, subscriptions, Studio & Community."
        navItems={navItems}
        activeNav={!isSuperAdmin && activeNav === 'tenants' ? 'studio' : activeNav}
        onSelectNav={setActiveNav}
        headerAction={
          isSuperAdmin ? (
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Provision Clothing Brand
            </button>
          ) : null
        }
      >
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-[#20201c] border border-[#2e2e29]">
            <div className="text-xs text-[#a1a19a]">Active ERP Tenants</div>
            <div className="text-2xl font-bold mt-1">{data?.kpis.activeTenants ?? '—'}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#20201c] border border-[#2e2e29]">
            <div className="text-xs text-[#a1a19a]">Monthly SaaS MRR</div>
            <div className="text-2xl font-bold mt-1 text-[#1677FF]">${data?.kpis.monthlyMrrUsd ?? 0}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#20201c] border border-[#2e2e29]">
            <div className="text-xs text-[#a1a19a]">Studio Projects</div>
            <div className="text-2xl font-bold mt-1">{data?.kpis.studioProjectsCount ?? '—'}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#20201c] border border-[#2e2e29]">
            <div className="text-xs text-[#a1a19a]">Total Platform Users</div>
            <div className="text-2xl font-bold mt-1">{data?.kpis.totalUsers ?? '—'}</div>
          </div>
        </div>

        {/* Tenants Table */}
        {(activeNav === 'tenants' && isSuperAdmin) && (
          <div className="bg-[#20201c] border border-[#2e2e29] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#2e2e29] flex items-center justify-between">
              <h2 className="text-sm font-bold">Business OS — Clothing Brand Tenants</h2>
              <span className="text-xs text-[#a1a19a]">Live PostgreSQL Data</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#141411] text-[#a1a19a] border-b border-[#2e2e29]">
                  <tr>
                    <th className="py-3 px-4">Brand</th>
                    <th className="py-3 px-4">Owner Email</th>
                    <th className="py-3 px-4">Plan</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2e2e29]">
                  {data?.tenants.map((t) => {
                    const status = t.subscription?.status ?? 'SUSPENDED';
                    return (
                      <tr key={t.id}>
                        <td className="py-3 px-4 font-semibold">{t.name}</td>
                        <td className="py-3 px-4 font-mono text-[#a1a19a]">{t.contactEmail}</td>
                        <td className="py-3 px-4">
                          {t.subscription?.plan} (${t.subscription?.monthlyPriceUsd ?? 0}/mo)
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              status === 'ACTIVE'
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-red-500/15 text-red-400'
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleToggleStatus(t.id, status)}
                            className="px-3 py-1 rounded-lg border border-[#2e2e29] bg-[#181815] hover:border-[#1677FF] text-xs"
                          >
                            {status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Studio Projects */}
        {(activeNav === 'studio' || !isSuperAdmin) && (
          <div className="bg-[#20201c] border border-[#2e2e29] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#2e2e29]">
              <h2 className="text-sm font-bold">Codex Studio — Client Projects</h2>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {data?.studioProjects.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-[#181815] border border-[#2e2e29] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{p.clientName}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] font-semibold">
                      {p.status}
                    </span>
                  </div>
                  <div className="text-[#a1a19a]">{p.projectTitle}</div>
                  <div className="pt-2 border-t border-[#2e2e29] flex justify-between text-[#a1a19a]">
                    <span>Source: {p.source}</span>
                    <span className="text-[#FEFEFE] font-semibold">${p.budgetUsd}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeNav === 'community' && isSuperAdmin && (
          <div className="p-6 rounded-2xl bg-[#20201c] border border-[#2e2e29] space-y-2">
            <h2 className="text-sm font-bold">Codex Community Governance (Phase 3 Ready)</h2>
            <p className="text-xs text-[#a1a19a]">
              Community RBAC roles are live. Use the Super Admin Switcher in the sidebar to inspect the Community Dashboard directly.
            </p>
          </div>
        )}

        {/* Create Tenant Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
            <form
              onSubmit={handleCreateTenant}
              className="bg-[#20201c] border border-[#2e2e29] rounded-2xl max-w-md w-full p-6 space-y-4"
            >
              <h3 className="text-base font-bold">Provision New Clothing Brand Tenant</h3>
              <div className="space-y-3 text-xs">
                <input
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Brand Name (e.g., StreetVibe Apparel)"
                  className="w-full px-3 py-2 rounded-lg bg-[#181815] border border-[#2e2e29]"
                />
                <input
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Owner Full Name"
                  className="w-full px-3 py-2 rounded-lg bg-[#181815] border border-[#2e2e29]"
                />
                <input
                  required
                  type="email"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  placeholder="Owner Email (Default pass: Codex@123)"
                  className="w-full px-3 py-2 rounded-lg bg-[#181815] border border-[#2e2e29]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-[#2e2e29] text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold"
                >
                  {creating ? 'Creating...' : 'Create Workspace'}
                </button>
              </div>
            </form>
          </div>
        )}
      </DashboardShell>
    </ProtectedRoute>
  );
}
