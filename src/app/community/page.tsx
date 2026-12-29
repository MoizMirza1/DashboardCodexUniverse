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
          <div className="p-6 rounded-2xl bg-[#20201c] border border-[#1677FF] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs text-[#1677FF] font-semibold">VERIFIED IMPACT PASSPORT</span>
                <h2 className="text-lg font-bold mt-0.5">{user?.fullName}</h2>
                <p className="text-xs text-[#a1a19a] font-mono">Passport ID: CX-IP-2026-0042</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-semibold">
                Codex Verified ✓
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#181815] border border-[#2e2e29]">
                <div className="text-[#a1a19a]">Supervised Projects</div>
                <div className="text-lg font-bold mt-0.5">3 Shipped</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#181815] border border-[#2e2e29]">
                <div className="text-[#a1a19a]">Mentor Rating</div>
                <div className="text-lg font-bold mt-0.5">4.9 / 5</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#181815] border border-[#2e2e29]">
                <div className="text-[#a1a19a]">Active Tab</div>
                <div className="text-sm font-semibold mt-1 capitalize">{activeNav}</div>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </ProtectedRoute>
  );
}
