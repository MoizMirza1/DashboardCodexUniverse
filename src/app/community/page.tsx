'use client';

import React, { useState } from 'react';
import { Award, BookOpen, FolderGit2, LayoutDashboard, MessageSquare } from 'lucide-react';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { DashboardShell, NavItem } from '@/components/layout/DashboardShell';

export default function CommunityDashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard');

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'learning', label: 'Learning Hub', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'passport', label: 'Impact Passport', icon: <Award className="w-4 h-4" /> },
    { id: 'reviews', label: 'Mentor Reviews', icon: <MessageSquare className="w-4 h-4" /> },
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
        <div key={activeNav} className="animate-fade-up">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-12 text-center space-y-2 shadow-sm">
            <h2 className="text-base font-semibold">{currentTabLabel}</h2>
            <p className="text-sm text-[var(--text-muted)]">No records available yet.</p>
          </div>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
