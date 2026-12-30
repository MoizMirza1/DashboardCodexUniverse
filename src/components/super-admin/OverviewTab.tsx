'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  Building2,
  Clock,
  DollarSign,
  RefreshCw,
  TrendingUp,
  Users,
} from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { daysUntil, SuperAdminData } from './types';

interface OverviewTabProps {
  data: SuperAdminData | null;
  onRefresh: () => Promise<void>;
}

export function OverviewTab({ data, onRefresh }: OverviewTabProps) {
  const [renewingId, setRenewingId] = useState<string | null>(null);

  const handleQuickRenew = async (tenantId: string) => {
    setRenewingId(tenantId);
    try {
      await apiRequest(`/super-admin/tenants/${tenantId}/renew`, {
        method: 'POST',
        body: JSON.stringify({ extendDays: 30, recordPayment: false }),
      });
      await onRefresh();
    } finally {
      setRenewingId(null);
    }
  };

  const kpis = data?.kpis;

  return (
    <div className="space-y-6">
      {/* 6 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Active Tenants</div>
            <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4">
            {kpis?.activeTenants ?? 0}
            <span className="text-sm font-medium text-[var(--text-muted)] ml-2">
              / {kpis?.totalTenants ?? 0} total
            </span>
          </div>
        </div>

        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Monthly Recurring Revenue</div>
            <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4 text-[#1677FF]">
            ${kpis?.monthlyMrrUsd ?? 0}
          </div>
        </div>

        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1677FF]/10 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Collected This Month</div>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4 text-emerald-500">
            ${kpis?.collectedThisMonthUsd ?? 0}
          </div>
        </div>

        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-amber-500/50 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Expiring in 7 Days</div>
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4">
            {kpis?.expiringSoonCount ?? 0}
          </div>
        </div>

        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Studio Projects &amp; Leads</div>
            <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4">
            {kpis?.studioProjectsCount ?? 0}
            <span className="text-sm font-medium text-[var(--text-muted)] ml-2">
              · {kpis?.openLeadsCount ?? 0} open leads
            </span>
          </div>
        </div>

        <div className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-[var(--text-muted)]">Total Platform Users</div>
            <div className="w-10 h-10 rounded-xl bg-[#1677FF]/10 text-[#1677FF] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-4xl font-extrabold tracking-tight mt-4">{kpis?.totalUsers ?? 0}</div>
        </div>
      </div>

      {/* Bottom Split: Expiring Soon Alerts + Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Expiring Soon */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[var(--border-main)] flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Expiring Soon / Overdue
            </h2>
            <span className="text-xs text-[var(--text-muted)]">Next 7 Days</span>
          </div>
          <div className="p-5 space-y-3">
            {!data?.expiringSoon?.length ? (
              <div className="py-8 text-center text-sm text-[var(--text-muted)]">
                All active subscriptions are healthy.
              </div>
            ) : (
              data.expiringSoon.map((t) => {
                const days = t.subscription ? daysUntil(t.subscription.endsAt) : 0;
                return (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">{t.name}</div>
                      <div className="text-xs text-[var(--text-muted)] truncate">{t.contactEmail}</div>
                      <div className="text-xs mt-1 font-semibold text-amber-500">
                        {days <= 0 ? `Expired ${Math.abs(days)}d ago` : `Expires in ${days}d`}
                      </div>
                    </div>
                    <button
                      onClick={() => handleQuickRenew(t.id)}
                      disabled={renewingId === t.id}
                      className="px-3.5 py-2 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] inline-flex items-center gap-1.5 shrink-0 transition"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${renewingId === t.id ? 'animate-spin' : ''}`} />
                      Renew +30d
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Audit Activity */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-[var(--border-main)] flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1677FF]" />
              Recent Admin Activity
            </h2>
          </div>
          <div className="divide-y divide-[var(--border-main)]">
            {!data?.auditLogs?.length ? (
              <div className="p-10 text-center text-sm text-[var(--text-muted)]">No activity yet.</div>
            ) : (
              data.auditLogs.slice(0, 8).map((log) => (
                <div key={log.id} className="px-6 py-3.5 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="font-semibold text-[var(--text-main)]">{log.actor.fullName}</span>{' '}
                    <span className="text-[var(--text-muted)]">→</span>{' '}
                    <span className="font-mono text-[#1677FF]">{log.action}</span>
                    {log.tenant && (
                      <span className="text-[var(--text-muted)]"> ({log.tenant.name})</span>
                    )}
                  </div>
                  <span className="text-[var(--text-muted)] shrink-0">
                    {new Date(log.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
