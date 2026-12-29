'use client';

import React from 'react';
import Link from 'next/link';
import { LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardKey } from '@/lib/rbac';

export interface NavItem {
  id: string;
  label: string;
  locked?: boolean;
  badge?: string;
}

interface DashboardShellProps {
  dashboard: DashboardKey;
  title: string;
  subtitle: string;
  navItems: NavItem[];
  activeNav: string;
  onSelectNav: (id: string) => void;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({
  dashboard,
  title,
  subtitle,
  navItems,
  activeNav,
  onSelectNav,
  headerAction,
  children,
}: DashboardShellProps) {
  const { user, logout } = useAuth();
  const isSuperAdmin = user?.platformRole === 'SUPER_ADMIN';

  return (
    <div className="min-h-screen bg-[#181815] text-[#FEFEFE] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#141411] border-b lg:border-b-0 lg:border-r border-[#2e2e29] p-4 flex flex-col justify-between gap-6 shrink-0">
        <div className="space-y-5">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 px-1">
            <img
              src="/logo.png"
              alt="Codex Universe"
              className="h-9 w-auto rounded-lg object-contain"
            />
          </Link>

          {/* Super Admin Cross-Dashboard Switcher */}
          {isSuperAdmin && (
            <div className="p-2.5 rounded-xl bg-[#20201c] border border-[#2e2e29] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1677FF]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Super Admin Switcher
              </div>
              <div className="grid grid-cols-3 gap-1 text-[11px]">
                <Link
                  href="/super-admin"
                  className={`text-center py-1 rounded-md font-medium transition ${
                    dashboard === 'super-admin'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[#181815] text-[#a1a19a] hover:text-[#FEFEFE]'
                  }`}
                >
                  Admin
                </Link>
                <Link
                  href="/erp"
                  className={`text-center py-1 rounded-md font-medium transition ${
                    dashboard === 'erp'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[#181815] text-[#a1a19a] hover:text-[#FEFEFE]'
                  }`}
                >
                  ERP
                </Link>
                <Link
                  href="/community"
                  className={`text-center py-1 rounded-md font-medium transition ${
                    dashboard === 'community'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[#181815] text-[#a1a19a] hover:text-[#FEFEFE]'
                  }`}
                >
                  Comm
                </Link>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-1">
            <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#a1a19a]">
              {title}
            </div>
            {navItems.map((item) =>
              item.locked ? (
                <div
                  key={item.id}
                  title="Restricted by RBAC"
                  className="px-3 py-2 rounded-lg text-xs text-[#a1a19a]/40 flex items-center justify-between cursor-not-allowed"
                >
                  <span>{item.label}</span>
                  <span>🔒</span>
                </div>
              ) : (
                <button
                  key={item.id}
                  onClick={() => onSelectNav(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition ${
                    activeNav === item.id
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'text-[#a1a19a] hover:bg-[#20201c] hover:text-[#FEFEFE]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded bg-black/25 text-[10px]">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            )}
          </nav>
        </div>

        {/* User Footer */}
        <div className="pt-4 border-t border-[#2e2e29] space-y-2.5">
          <div className="px-1">
            <div className="text-xs font-semibold truncate">{user?.fullName}</div>
            <div className="text-[11px] text-[#a1a19a] truncate">{user?.email}</div>
            <div className="mt-1 inline-block px-2 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] text-[10px] font-semibold">
              {user?.tenant ? `${user.tenant.role} · ${user.tenant.name}` : user?.platformRole}
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-[#2e2e29] bg-[#20201c] text-xs font-medium text-[#FEFEFE] hover:bg-[#2a2a25] transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-[#2e2e29] bg-[#181815]/90 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold tracking-tight">{title}</h1>
            <p className="text-xs text-[#a1a19a]">{subtitle}</p>
          </div>
          {headerAction}
        </header>

        <main className="flex-1 p-5 sm:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
