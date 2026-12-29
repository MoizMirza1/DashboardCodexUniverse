'use client';

import React, { useState } from 'react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';

export default function CommunityDashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard');

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'learning', label: 'Learning Hub' },
    { id: 'projects', label: 'Projects' },
    { id: 'passport', label: 'Impact Passport' },
    { id: 'reviews', label: 'Mentor Reviews' },
  ];

  const currentTabLabel = navItems.find((n) => n.id === activeNav)?.label || 'Dashboard';

  return (
    <ProtectedRoute dashboard="community">
      <DashboardShell
        dashboard="community"
        title="Codex Community"
        subtitle="Learning, supervised projects, and Impact Passport."
        navItems={navItems}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
      >
        <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-12 text-center space-y-2">
          <h2 className="text-base font-semibold">{currentTabLabel}</h2>
          <p className="text-sm text-[var(--text-muted)]">No records available yet.</p>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
