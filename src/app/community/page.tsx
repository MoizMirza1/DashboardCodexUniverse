'use client';

import React, { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';
import { useAuth } from '@/context/AuthContext';

export default function CommunityDashboardPage() {
  const { user } = useAuth();
  const [activeNav, setActiveNav] = useState('passport');

  const navItems: NavItem[] = [
    { id: 'passport', label: 'Impact Passport' },
    { id: 'learning', label: 'Learning Hub' },
    { id: 'projects', label: 'Supervised Projects' },
    { id: 'mentors', label: 'Mentor Reviews' },
  ];

  return (
    <ProtectedRoute dashboard="community">
      <DashboardShell
        dashboard="community"
        title="Codex Community"
        subtitle="Talent, supervised real-world projects & verified Impact Passport."
        navItems={navItems}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
      >
        <div className="space-y-6">
          <div className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[#1677FF] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs text-[#1677FF] font-semibold tracking-wider">
                  VERIFIED IMPACT PASSPORT
                </span>
                <h2 className="text-2xl font-bold mt-1">{user?.fullName}</h2>
                <p className="text-sm text-[var(--text-muted)] font-mono mt-0.5">Passport ID: CX-IP-2026-0042</p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-500 text-sm font-semibold">
                Codex Verified ✓
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Supervised Projects</div>
                <div className="text-2xl font-bold mt-1">3 Shipped</div>
              </div>
              <div className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Mentor Rating</div>
                <div className="text-2xl font-bold mt-1">4.9 / 5</div>
              </div>
              <div className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                <div className="text-sm text-[var(--text-muted)]">Active Tab</div>
                <div className="text-lg font-semibold mt-1 capitalize">{activeNav}</div>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
