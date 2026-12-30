'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Briefcase,
  Building2,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Plus,
  Shield,
} from 'lucide-react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { SuperAdminData } from '@/components/super-admin/types';
import { OverviewTab } from '@/components/super-admin/OverviewTab';
import { TenantsTab } from '@/components/super-admin/TenantsTab';
import { SubscriptionsTab } from '@/components/super-admin/SubscriptionsTab';
import { StudioTab } from '@/components/super-admin/StudioTab';
import { CommunityTab } from '@/components/super-admin/CommunityTab';
import { TeamTab } from '@/components/super-admin/TeamTab';
import { AuditLogsTab } from '@/components/super-admin/AuditLogsTab';

export default function SuperAdminPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.platformRole === 'SUPER_ADMIN';

  const [activeNav, setActiveNav] = useState(isSuperAdmin ? 'overview' : 'studio');
  const [data, setData] = useState<SuperAdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showCreateTenant, setShowCreateTenant] = useState(false);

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

  const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'tenants', label: 'Business OS Tenants', icon: <Building2 className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'subscriptions', label: 'Subscriptions', icon: <CreditCard className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'studio', label: 'Codex Studio', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'community', label: 'Codex Community', icon: <GraduationCap className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'team', label: 'Team & Roles', icon: <Shield className="w-4 h-4" />, locked: !isSuperAdmin },
    { id: 'audit', label: 'Audit Logs', icon: <FileText className="w-4 h-4" />, locked: !isSuperAdmin },
  ];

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
              onClick={() => {
                setActiveNav('tenants');
                setShowCreateTenant(true);
              }}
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
          {activeNav === 'overview' && isSuperAdmin && (
            <OverviewTab data={data} onRefresh={fetchOverview} />
          )}

          {activeNav === 'tenants' && isSuperAdmin && (
            <TenantsTab
              tenants={data?.tenants ?? []}
              showCreateModal={showCreateTenant}
              onCloseCreateModal={() => setShowCreateTenant(false)}
              onRefresh={fetchOverview}
            />
          )}

          {activeNav === 'subscriptions' && isSuperAdmin && (
            <SubscriptionsTab
              tenants={data?.tenants ?? []}
              payments={data?.payments ?? []}
              onRefresh={fetchOverview}
            />
          )}

          {activeNav === 'studio' && (
            <StudioTab
              leads={data?.studioLeads ?? []}
              projects={data?.studioProjects ?? []}
              onRefresh={fetchOverview}
            />
          )}

          {activeNav === 'community' && isSuperAdmin && (
            <CommunityTab
              registrationMode={data?.communityRegistrationMode ?? 'WAITLIST'}
              onRefresh={fetchOverview}
            />
          )}

          {activeNav === 'team' && isSuperAdmin && (
            <TeamTab members={data?.teamMembers ?? []} onRefresh={fetchOverview} />
          )}

          {activeNav === 'audit' && isSuperAdmin && (
            <AuditLogsTab logs={data?.auditLogs ?? []} />
          )}
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
