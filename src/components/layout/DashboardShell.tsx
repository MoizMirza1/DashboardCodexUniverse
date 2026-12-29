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
      <aside className="w-full lg:w-72 bg-[#141411] border-b lg:border-b-0 lg:border-r border-[#2e2e29] p-5 flex flex-col justify-between gap-6 shrink-0">
        <div className="space-y-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 px-1">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#181815] border border-[#2e2e29] flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Codex Universe"
                className="w-14 h-14 object-contain scale-125"
              />
            </div>
            <div className="min-w-0">
              <div className="text-base font-bold tracking-tight text-[#FEFEFE] leading-tight">
                Codex Universe
              </div>
              <div className="text-xs text-[#a1a19a] truncate">
                {dashboard === 'super-admin'
                  ? 'Super Admin'
                  : dashboard === 'erp'
                  ? 'Business OS ERP'
                  : 'Community Hub'}
              </div>
            </div>
          </Link>

          {/* Super Admin Cross-Dashboard Switcher */}
          {isSuperAdmin && (
            <div className="p-3 rounded-xl bg-[#20201c] border border-[#2e2e29] space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1677FF]">
                <ShieldCheck className="w-4 h-4" />
                Dashboard Switcher
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <Link
                  href="/super-admin"
                  className={`text-center py-1.5 rounded-lg font-medium transition ${
                    dashboard === 'super-admin'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[#181815] text-[#a1a19a] hover:text-[#FEFEFE]'
                  }`}
                >
                  Admin
                </Link>
                <Link
                  href="/erp"
                  className={`text-center py-1.5 rounded-lg font-medium transition ${
                    dashboard === 'erp'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[#181815] text-[#a1a19a] hover:text-[#FEFEFE]'
                  }`}
                >
                  ERP
                </Link>
                <Link
                  href="/community"
                  className={`text-center py-1.5 rounded-lg font-medium transition ${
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
          <nav className="space-y-1.5">
            <div className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-[#a1a19a]">
              Navigation
            </div>
            {navItems.map((item) =>
              item.locked ? (
                <div
                  key={item.id}
                  title="Restricted by RBAC"
                  className="px-3.5 py-2.5 rounded-xl text-sm text-[#a1a19a]/40 flex items-center justify-between cursor-not-allowed"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="text-xs">🔒</span>
                </div>
              ) : (
                <button
                  key={item.id}
                  onClick={() => onSelectNav(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition ${
                    activeNav === item.id
                      ? 'bg-[#1677FF] text-[#FEFEFE] shadow-sm'
                      : 'text-[#a1a19a] hover:bg-[#20201c] hover:text-[#FEFEFE]'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-md bg-black/25 text-xs font-semibold shrink-0 ml-2">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            )}
          </nav>
        </div>

        {/* User Footer */}
        <div className="pt-4 border-t border-[#2e2e29] space-y-3">
          <div className="px-1 space-y-0.5">
            <div className="text-sm font-semibold truncate">{user?.fullName}</div>
            <div className="text-xs text-[#a1a19a] truncate">{user?.email}</div>
            <div className="pt-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] text-xs font-semibold">
                {user?.tenant ? `${user.tenant.role} · ${user.tenant.name}` : user?.platformRole}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2e2e29] bg-[#20201c] text-sm font-medium text-[#FEFEFE] hover:bg-[#2a2a25] transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Full-Width Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-[#2e2e29] bg-[#181815]/95 px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="text-sm text-[#a1a19a] mt-0.5">{subtitle}</p>
          </div>
          {headerAction}
        </header>

        <main className="flex-1 p-6 lg:p-8 w-full">{children}</main>
      </div>
    </div>
  );
}
