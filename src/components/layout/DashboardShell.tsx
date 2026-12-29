'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { LogOut, Moon, Settings, ShieldCheck, Sun } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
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
  const { theme, setTheme, toggleTheme } = useTheme();
  const isSuperAdmin = user?.platformRole === 'SUPER_ADMIN';

  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-[var(--bg-sidebar)] border-b lg:border-b-0 lg:border-r border-[var(--border-main)] p-5 flex flex-col justify-between gap-6 shrink-0">
        <div className="space-y-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 px-1">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#181815] border border-[var(--border-main)] flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Codex Universe"
                className="w-14 h-14 object-contain scale-125"
              />
            </div>
            <div className="min-w-0">
              <div className="text-base font-bold tracking-tight leading-tight">
                Codex Universe
              </div>
              <div className="text-xs text-[var(--text-muted)] truncate">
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
            <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] space-y-2">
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
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  Admin
                </Link>
                <Link
                  href="/erp"
                  className={`text-center py-1.5 rounded-lg font-medium transition ${
                    dashboard === 'erp'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  ERP
                </Link>
                <Link
                  href="/community"
                  className={`text-center py-1.5 rounded-lg font-medium transition ${
                    dashboard === 'community'
                      ? 'bg-[#1677FF] text-[#FEFEFE]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  Comm
                </Link>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-1.5">
            <div className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Navigation
            </div>
            {navItems.map((item) =>
              item.locked ? (
                <div
                  key={item.id}
                  title="Restricted by RBAC"
                  className="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-muted)] opacity-45 flex items-center justify-between cursor-not-allowed"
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
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-md bg-black/20 text-xs font-semibold shrink-0 ml-2">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            )}
          </nav>
        </div>

        {/* User Footer */}
        <div className="pt-4 border-t border-[var(--border-main)] space-y-3">
          <div className="px-1 space-y-0.5">
            <div className="text-sm font-semibold truncate">{user?.fullName}</div>
            <div className="text-xs text-[var(--text-muted)] truncate">{user?.email}</div>
            <div className="pt-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] text-xs font-semibold">
                {user?.tenant ? `${user.tenant.role} · ${user.tenant.name}` : user?.platformRole}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-sm font-medium hover:bg-[var(--bg-hover)] transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Full-Width Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-[var(--border-main)] bg-[var(--bg-surface)] px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">{subtitle}</p>
          </div>

          {/* Top-Right Controls: Page Action + Quick Theme Toggle + Settings Dropdown */}
          <div className="flex items-center gap-2.5">
            {headerAction}

            {/* 1-Click Black / White Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Black Theme'}
              className="p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] transition flex items-center gap-2 text-xs font-semibold"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">White</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#1677FF]" />
                  <span className="hidden sm:inline">Black</span>
                </>
              )}
            </button>

            {/* Top-Right Settings Menu */}
            <div className="relative" ref={settingsRef}>
              <button
                type="button"
                onClick={() => setSettingsOpen((prev) => !prev)}
                title="Dashboard Settings"
                className="p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] transition"
              >
                <Settings className="w-4 h-4" />
              </button>

              {settingsOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-xl p-4 space-y-4 z-50">
                  <div className="pb-3 border-b border-[var(--border-main)]">
                    <div className="text-sm font-bold">Dashboard Settings</div>
                    <div className="text-xs text-[var(--text-muted)] truncate">{user?.email}</div>
                  </div>

                  {/* Theme Selector */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Appearance Theme
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                          theme === 'dark'
                            ? 'border-[#1677FF] bg-[#1677FF]/15 text-[#1677FF]'
                            : 'border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5" />
                        Black
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition ${
                          theme === 'light'
                            ? 'border-[#1677FF] bg-[#1677FF]/15 text-[#1677FF]'
                            : 'border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5" />
                        White
                      </button>
                    </div>
                  </div>

                  {/* Account Role Summary */}
                  <div className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-xs space-y-1">
                    <div className="text-[var(--text-muted)]">Active RBAC Role</div>
                    <div className="font-semibold text-[#1677FF]">
                      {user?.tenant ? `${user.tenant.role} (${user.tenant.name})` : user?.platformRole}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={logout}
                    className="w-full py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-xs font-semibold flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 w-full">{children}</main>
      </div>
    </div>
  );
}
