'use client';

import React, { useState } from 'react';
import { KeyRound, Plus, RefreshCw } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { generateStrongPassword, TeamMemberRow } from './types';

interface TeamTabProps {
  members: TeamMemberRow[];
  onRefresh: () => Promise<void>;
}

const ROLES = ['SUPER_ADMIN', 'STUDIO_ADMIN', 'STUDIO_MEMBER', 'COMMUNITY_ADMIN'];

export function TeamTab({ members, onRefresh }: TeamTabProps) {
  const { user } = useAuth();
  const [showAdd, setShowAdd] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(generateStrongPassword());
  const [platformRole, setPlatformRole] = useState('STUDIO_MEMBER');
  const [saving, setSaving] = useState(false);

  const [resetTarget, setResetTarget] = useState<TeamMemberRow | null>(null);
  const [newPassword, setNewPassword] = useState(generateStrongPassword());

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/super-admin/team', {
        method: 'POST',
        body: JSON.stringify({ fullName, email, password, platformRole }),
      });
      setFullName('');
      setEmail('');
      setPassword(generateStrongPassword());
      setShowAdd(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleRoleChange = async (userId: string, nextRole: string) => {
    await apiRequest(`/super-admin/team/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ platformRole: nextRole }),
    });
    await onRefresh();
  };

  const handleToggleActive = async (userId: string, isActive: boolean) => {
    await apiRequest(`/super-admin/team/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive: !isActive }),
    });
    await onRefresh();
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setSaving(true);
    try {
      await apiRequest(`/super-admin/team/${resetTarget.id}/reset-password`, {
        method: 'POST',
        body: JSON.stringify({ newPassword }),
      });
      setResetTarget(null);
      setNewPassword(generateStrongPassword());
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border-main)] flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold">Internal Team &amp; Platform RBAC</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Manage Codex Universe founders, developers, designers, and marketing roles.
            </p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] inline-flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" /> Add Team Member
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-6">Member</th>
                <th className="py-3.5 px-6">Platform Role</th>
                <th className="py-3.5 px-6">Last Login</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)]">
              {members.map((m) => {
                const isSelf = m.id === user?.id;
                return (
                  <tr key={m.id} className="hover:bg-[var(--bg-hover)]">
                    <td className="py-3.5 px-6">
                      <div className="font-semibold">{m.fullName}</div>
                      <div className="text-xs text-[var(--text-muted)]">{m.email}</div>
                    </td>
                    <td className="py-3.5 px-6">
                      <select
                        disabled={isSelf}
                        value={m.platformRole}
                        onChange={(e) => handleRoleChange(m.id, e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-main)] text-xs font-semibold disabled:opacity-60"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-6 text-xs text-[var(--text-muted)]">
                      {m.lastLoginAt ? new Date(m.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="py-3.5 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          m.isActive
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-red-500/15 text-red-500'
                        }`}
                      >
                        {m.isActive ? 'ACTIVE' : 'DISABLED'}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right space-x-2">
                      <button
                        onClick={() => {
                          setResetTarget(m);
                          setNewPassword(generateStrongPassword());
                        }}
                        title="Reset Password"
                        className="p-2 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] transition inline-flex"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>
                      {!isSelf && (
                        <button
                          onClick={() => handleToggleActive(m.id, m.isActive)}
                          className="px-3 py-1.5 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold transition"
                        >
                          {m.isActive ? 'Disable' : 'Enable'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Team Member Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddMember}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Add Internal Team Member</h3>
            <div className="space-y-3 text-sm">
              <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <div className="flex gap-2">
                <input required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono" />
                <button type="button" onClick={() => setPassword(generateStrongPassword())} className="px-3 rounded-xl border border-[var(--border-main)] text-xs font-semibold inline-flex items-center gap-1">
                  <RefreshCw className="w-3.5 h-3.5" /> Gen
                </button>
              </div>
              <select value={platformRole} onChange={(e) => setPlatformRole(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">Add Member</button>
            </div>
          </form>
        </div>
      )}

      {/* Reset Team Password Modal */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleResetPassword}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Reset Password — {resetTarget.fullName}</h3>
            <div className="flex gap-2">
              <input required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono text-sm" />
              <button type="button" onClick={() => setNewPassword(generateStrongPassword())} className="px-3 rounded-xl border border-[var(--border-main)] text-xs font-semibold">Generate</button>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setResetTarget(null)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">Reset Password</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
