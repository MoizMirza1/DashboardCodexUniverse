'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, LogOut, Moon, Settings, Sun, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { DashboardKey } from '@/lib/rbac';

export interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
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

  const portalLoginPath =
    dashboard === 'super-admin'
      ? '/super-admin/login'
      : dashboard === 'erp'
      ? '/erp/login'
      : '/community/login';

  const initials = (user?.fullName || 'CU')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col lg:flex-row">
      {/* Modern Sidebar */}
      <aside className="w-full lg:w-72 bg-[var(--bg-sidebar)] border-b lg:border-b-0 lg:border-r border-[var(--border-main)] p-5 flex flex-col justify-between gap-6 shrink-0">
        <div className="space-y-6">
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center gap-3 px-1">
            <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#181815] border border-[var(--border-main)] flex items-center justify-center shrink-0 shadow-sm group-hover:border-[#1677FF] transition-colors">
              <img
                src="/logo.png"
                alt="Codex Universe"
                className="w-13 h-13 object-contain scale-125"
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
                  ? 'Business OS'
                  : 'Community'}
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="space-y-1">
            <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Menu
            </div>
            {navItems.map((item) =>
              item.locked ? (
                <div
                  key={item.id}
                  title="Restricted by RBAC"
                  className="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-muted)] opacity-40 flex items-center justify-between cursor-not-allowed"
                >
                  <span className="flex items-center gap-3 truncate">
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="text-xs">🔒</span>
                </div>
              ) : (
                <button
                  key={item.id}
                  onClick={() => onSelectNav(item.id)}
                  className={`group w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-all duration-200 ${
                    activeNav === item.id
                      ? 'bg-[#1677FF] text-[#FEFEFE] shadow-md shadow-[#1677FF]/25'
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)] hover:translate-x-1'
                  }`}
                >
                  <span className="flex items-center gap-3 truncate">
                    <span className={activeNav === item.id ? 'text-[#FEFEFE]' : 'text-[var(--text-muted)] group-hover:text-[#1677FF] transition-colors'}>
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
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

        {/* User Profile Footer */}
        <div className="pt-4 border-t border-[var(--border-main)] space-y-3">
          <Link
            href="/profile"
            className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-[var(--bg-hover)] transition"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-10 h-10 rounded-xl object-cover border border-[var(--border-main)] shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/15 text-[#1677FF] border border-[#1677FF]/30 flex items-center justify-center text-xs font-bold shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-sm font-semibold truncate">{user?.fullName}</div>
              <div className="text-xs text-[var(--text-muted)] truncate">{user?.email}</div>
            </div>
          </Link>
          <button
            onClick={() => logout(portalLoginPath)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] text-sm font-medium hover:border-[#1677FF]/50 hover:bg-[var(--bg-hover)] transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Full-Width Content */}
      <div className="relative flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Subtle Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[220px] rounded-full bg-[#1677FF]/10 blur-[100px]" />

        {/* Sticky Glass Topbar */}
        <header className="sticky top-0 z-20 border-b border-[var(--border-main)] bg-[var(--bg-surface)]/85 backdrop-blur-md px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">{subtitle}</p>
          </div>

          {/* Top-Right Controls */}
          <div className="flex items-center gap-2.5">
            {isSuperAdmin && dashboard !== 'super-admin' && (
              <Link
                href="/super-admin"
                className="px-3.5 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 hover:-translate-x-0.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Super Admin</span>
              </Link>
            )}
            {headerAction}

            {/* 1-Click Black / White Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Black Theme'}
              className="p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] hover:border-[#1677FF]/40 transition-all duration-200 flex items-center gap-2 text-xs font-semibold"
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
                className="group p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] hover:border-[#1677FF]/40 transition-all duration-200"
              >
                <Settings className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </button>

              {settingsOpen && (
                <div className="animate-scale-in absolute right-0 mt-2.5 w-72 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] shadow-2xl p-4 space-y-4 z-50">
                  <div className="pb-3 border-b border-[var(--border-main)]">
                    <div className="text-sm font-bold">Dashboard Settings</div>
                    <div className="text-xs text-[var(--text-muted)] truncate">{user?.email}</div>
                  </div>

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

                  <div className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-xs space-y-1">
                    <div className="text-[var(--text-muted)]">Role</div>
                    <div className="font-semibold text-[#1677FF]">
                      {user?.tenant ? `${user.tenant.role} (${user.tenant.name})` : user?.platformRole}
                    </div>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setSettingsOpen(false)}
                    className="w-full py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <User className="w-3.5 h-3.5 text-[#1677FF]" />
                    My Profile &amp; Security
                  </Link>

                  <button
                    type="button"
                    onClick={() => logout(portalLoginPath)}
                    className="w-full py-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="relative z-10 flex-1 p-6 lg:p-8 w-full">{children}</main>
      </div>
    </div>
  );
}
