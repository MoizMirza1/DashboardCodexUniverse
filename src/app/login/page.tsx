'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/lib/api';

const DUMMY_ACCOUNTS = [
  {
    label: 'Super Admin (Founder)',
    email: 'superadmin@codexuniverse.com',
    role: 'SUPER_ADMIN · All 3 Dashboards',
  },
  {
    label: 'Studio Admin (Anas)',
    email: 'anas@codexuniverse.com',
    role: 'STUDIO_ADMIN · Studio Ops',
  },
  {
    label: 'Clothing Brand Owner (Active)',
    email: 'owner@urbanthread.com',
    role: 'TENANT_ADMIN · UrbanThread ERP',
  },
  {
    label: 'Clothing Brand Staff (Limited)',
    email: 'staff@urbanthread.com',
    role: 'TENANT_STAFF · Orders & Stock Only',
  },
  {
    label: 'Suspended Brand Owner',
    email: 'owner@knitcraft.com',
    role: 'TENANT_ADMIN · Subscription Locked',
  },
  {
    label: 'Community Member',
    email: 'community@codexuniverse.com',
    role: 'COMMUNITY_MEMBER · Impact Passport',
  },
];

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('superadmin@codexuniverse.com');
  const [password, setPassword] = useState('Codex@123');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to reach backend API. Make sure backend is running on port 5000.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#181815] text-[#FEFEFE] flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Login Card */}
        <div className="bg-[#20201c] border border-[#2e2e29] rounded-2xl p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#181815] border border-[#2e2e29] flex items-center justify-center">
                <img src="/logo.png" alt="Codex Universe" className="w-14 h-14 object-contain scale-125" />
              </div>
              <span className="text-lg font-bold">Codex Universe</span>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Sign in to Codex Universe</h1>
              <p className="text-sm text-[#a1a19a] mt-1">
                Unified RBAC Login — automatically routes you to Super Admin, Business OS ERP, or Community.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs text-[#a1a19a] block">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#a1a19a] absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#181815] border border-[#2e2e29] text-sm text-[#FEFEFE] focus:outline-none focus:border-[#1677FF]"
                  placeholder="you@codexuniverse.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-[#a1a19a] block">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#a1a19a] absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#181815] border border-[#2e2e29] text-sm text-[#FEFEFE] focus:outline-none focus:border-[#1677FF]"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] disabled:opacity-60 transition"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-[11px] text-[#a1a19a]">
            Default password for all seeded PostgreSQL test accounts: <code className="text-[#FEFEFE]">Codex@123</code>
          </p>
        </div>

        {/* Seeded Dummy Accounts Quick-Fill Panel */}
        <div className="bg-[#141411] border border-[#2e2e29] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#1677FF]" />
            <h2 className="text-sm font-bold">Seeded RBAC Test Accounts (1-Click Fill)</h2>
          </div>
          <p className="text-xs text-[#a1a19a]">
            Click any role below to auto-fill credentials and test live PostgreSQL RBAC routing across all 3 dashboards.
          </p>
          <div className="space-y-2">
            {DUMMY_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword('Codex@123');
                  setError(null);
                }}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  email === acc.email
                    ? 'bg-[#1677FF]/15 border-[#1677FF]'
                    : 'bg-[#20201c] border-[#2e2e29] hover:border-[#1677FF]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#FEFEFE]">{acc.label}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#181815] text-[#1677FF] font-medium">
                    Fill
                  </span>
                </div>
                <div className="text-[11px] text-[#a1a19a] font-mono mt-0.5">{acc.email}</div>
                <div className="text-[11px] text-[#a1a19a] mt-0.5">{acc.role}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
