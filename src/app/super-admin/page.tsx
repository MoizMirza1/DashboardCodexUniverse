'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Building2,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Plus,
  RefreshCw,
  Shield,
  Users,
} from 'lucide-react';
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

  const [activeNav, setActiveNav] = useState(isSuperAdmin ? 'overview' : 'studio');
  const [data, setData] = useState<SuperAdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [brandName, setBrandName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [creating, setCreating] = useState(false);

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$';
    let pwd = '';
    for (let i = 0; i < 12; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setOwnerPassword(pwd);
  };

  const fetchOverview = useCallback(async () => {
    try {
      const res = await apiRequest<SuperAdminData>('/super-admin/overview');
      setData(res);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
    }
  }, []);

  useEffect(() => {
    if (user) {
      if (user.platformRole !== 'SUPER_ADMIN' && activeNav === 'overview') {
        setActiveNav('studio');
      }
      fetchOverview();
    }
  }, [user, fetchOverview, activeNav]);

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
          ownerPassword,
          plan: 'MONTHLY',
          monthlyPriceUsd: 59,
        }),
      });
      setBrandName('');
      setOwnerName('');
      setOwnerEmail('');
      setOwnerPassword('');
      setShowModal(false);
      fetchOverview();
    } finally {
      setCreating(false);
    }
  };

  const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'tenants', label: 'Business OS Tenants', icon: <Building2 className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'subscriptions', label: 'Subscriptions', icon: <CreditCard className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'studio', label: 'Codex Studio', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'community', label: 'Codex Community', icon: <GraduationCap className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'team', label: 'Team & Roles', icon: <Shield className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'audit', label: 'Audit Logs', icon: <FileText className="w-4 h-4" />, locked: !isSuperAdmin },
  ];

  const currentTabLabel = navItems.find((n) => n.id === activeNav)?.label || 'Overview';

  return (
    <ProtectedRoute dashboard="super-admin">
      <DashboardShell
        dashboard="super-admin"
        title="Super Admin"
        subtitle="Manage Codex Studio, Business OS tenants, subscriptions, and Community."
        navItems={navItems}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        headerAction={
          isSuperAdmin ? (
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] flex items-center gap-2 transition-all duration-200 shadow-md shadow-[#1677FF]/25 hover:shadow-lg hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" /> Add Business Tenant
            </button>
          ) : null
        }
      >
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 text-sm">
            {error}
          </div>
        )}

        <div key={activeNav} className="animate-fade-up">
          {/* Overview Tab */}
          {activeNav === 'overview' && isSuperAdmin && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-[var(--text-muted)]">Active Tenants</div>
                    <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Building2 className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-4xl font-extrabold tracking-tight mt-4">{data?.kpis.activeTenants ?? 0}</div>
                </div>

                <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-[var(--text-muted)]">Monthly Revenue</div>
                    <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-4xl font-extrabold tracking-tight mt-4 text-[#1677FF]">
                    ${data?.kpis.monthlyMrrUsd ?? 0}
                  </div>
                </div>

                <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-[var(--text-muted)]">Studio Projects</div>
                    <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-4xl font-extrabold tracking-tight mt-4">{data?.kpis.studioProjectsCount ?? 0}</div>
                </div>

                <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-[var(--text-muted)]">Total Users</div>
                    <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-4xl font-extrabold tracking-tight mt-4">{data?.kpis.totalUsers ?? 0}</div>
                </div>
              </div>
            </div>
          )}

          {/* Tenants Tab */}
          {activeNav === 'tenants' && isSuperAdmin && (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-[var(--border-main)] flex items-center justify-between">
                <h2 className="text-base font-bold">Business OS Tenants</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-4 px-6">Business Name</th>
                      <th className="py-4 px-6">Owner Email</th>
                      <th className="py-4 px-6">Plan</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-main)]">
                    {data?.tenants.map((t) => {
                      const status = t.subscription?.status ?? 'SUSPENDED';
                      return (
                        <tr key={t.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                          <td className="py-4 px-6 font-semibold">{t.name}</td>
                          <td className="py-4 px-6 text-[var(--text-muted)]">{t.contactEmail}</td>
                          <td className="py-4 px-6">
                            {t.subscription?.plan} (${t.subscription?.monthlyPriceUsd ?? 0}/mo)
                          </td>
                          <td className="py-4 px-6">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                status === 'ACTIVE'
                                  ? 'bg-emerald-500/15 text-emerald-500'
                                  : 'bg-red-500/15 text-red-500'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => handleToggleStatus(t.id, status)}
                                className="px-3.5 py-1.5 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold transition"
                              >
                                {status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                              </button>
                              <Link
                                href={`/erp?tenantId=${t.id}`}
                                className="px-3.5 py-1.5 rounded-lg bg-[#1677FF] text-[#FEFEFE] hover:bg-[#0e63db] text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-sm"
                              >
                                <span>Open ERP</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Studio Tab */}
          {activeNav === 'studio' && (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-[var(--border-main)]">
                <h2 className="text-base font-bold">Codex Studio Projects</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {data?.studioProjects.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 transition-all duration-300 space-y-3 text-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-base">{p.clientName}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] text-xs font-semibold">
                        {p.status}
                      </span>
                    </div>
                    <div className="text-[var(--text-muted)]">{p.projectTitle}</div>
                    <div className="pt-3 border-t border-[var(--border-main)] flex justify-between text-xs text-[var(--text-muted)]">
                      <span>Source: {p.source}</span>
                      <span className="text-[var(--text-main)] font-bold text-sm">${p.budgetUsd}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Community Tab with Direct Access Button */}
          {activeNav === 'community' && isSuperAdmin && (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <h2 className="text-base font-bold">Codex Community</h2>
                <p className="text-sm text-[var(--text-muted)]">
                  Access and manage the Codex Community dashboard as Super Admin.
                </p>
              </div>
              <Link
                href="/community"
                className="px-4 py-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] hover:bg-[#0e63db] text-sm font-semibold inline-flex items-center gap-2 transition shadow-md shadow-[#1677FF]/25 hover:-translate-y-0.5 shrink-0"
              >
                <span>Open Community</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Clean Empty Shell for Other Tabs */}
          {['subscriptions', 'team', 'audit'].includes(activeNav) && isSuperAdmin && (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-12 text-center space-y-2 shadow-sm">
              <h2 className="text-base font-semibold">{currentTabLabel}</h2>
              <p className="text-sm text-[var(--text-muted)]">No data available yet.</p>
            </div>
          )}
        </div>

        {/* Add Business Tenant Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <form
              onSubmit={handleCreateTenant}
              className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl"
            >
              <div>
                <h3 className="text-lg font-bold">Add Business Tenant</h3>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Create a new Business OS workspace and assign its admin account.
                </p>
              </div>
              <div className="space-y-3.5 text-sm">
                <input
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Business Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
                <input
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Owner Full Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
                <input
                  required
                  type="email"
                  value={ownerEmail}
                  onChange={(e) => setOwnerEmail(e.target.value)}
                  placeholder="Owner Email"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                />
                <div className="flex gap-2">
                  <input
                    required
                    minLength={6}
                    type="text"
                    value={ownerPassword}
                    onChange={(e) => setOwnerPassword(e.target.value)}
                    placeholder="Owner Password (min 6 chars)"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                  />
                  <button
                    type="button"
                    onClick={generatePassword}
                    className="px-3.5 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold inline-flex items-center gap-1.5 transition shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Generate
                  </button>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-sm font-medium hover:bg-[var(--bg-hover)] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] transition shadow-md shadow-[#1677FF]/25"
                >
                  {creating ? 'Creating...' : 'Create Tenant'}
                </button>
              </div>
            </form>
          </div>
        )}
      </DashboardShell>
    </ProtectedRoute>
  );
}
