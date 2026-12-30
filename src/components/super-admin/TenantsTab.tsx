'use client';

import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  RefreshCw,
  Search,
  Settings2,
} from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { ERP_MODULES } from '@/lib/rbac';
import { daysUntil, generateStrongPassword, TenantRow } from './types';

interface TenantsTabProps {
  tenants: TenantRow[];
  showCreateModal: boolean;
  onCloseCreateModal: () => void;
  onRefresh: () => Promise<void>;
}

export function TenantsTab({
  tenants,
  showCreateModal,
  onCloseCreateModal,
  onRefresh,
}: TenantsTabProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Create Tenant State
  const [brandName, setBrandName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPassword, setOwnerPassword] = useState(generateStrongPassword());
  const [plan, setPlan] = useState('MONTHLY');
  const [monthlyPriceUsd, setMonthlyPriceUsd] = useState('59');
  const [durationDays, setDurationDays] = useState('30');
  const [maxStaff, setMaxStaff] = useState('5');
  const [enabledModules, setEnabledModules] = useState<string[]>(
    ERP_MODULES.map((m) => m.id)
  );
  const [submitting, setSubmitting] = useState(false);

  // Created Credentials Confirmation
  const [createdCreds, setCreatedCreds] = useState<{
    brandName: string;
    email: string;
    password: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Renew Modal
  const [renewTenant, setRenewTenant] = useState<TenantRow | null>(null);
  const [extendDays, setExtendDays] = useState('30');
  const [recordPayment, setRecordPayment] = useState(true);
  const [payMethod, setPayMethod] = useState('BANK_TRANSFER');

  // Reset Password Modal
  const [resetTenant, setResetTenant] = useState<TenantRow | null>(null);
  const [newPassword, setNewPassword] = useState(generateStrongPassword());

  // Edit Tenant Modal
  const [editTenant, setEditTenant] = useState<TenantRow | null>(null);
  const [editPlan, setEditPlan] = useState('MONTHLY');
  const [editPrice, setEditPrice] = useState('59');
  const [editMaxStaff, setEditMaxStaff] = useState('5');
  const [editModules, setEditModules] = useState<string[]>([]);

  const filtered = tenants.filter((t) => {
    const q = search.toLowerCase();
    const matchesQuery =
      t.name.toLowerCase().includes(q) || t.contactEmail.toLowerCase().includes(q);
    const status = t.subscription?.status ?? 'SUSPENDED';
    const matchesStatus = statusFilter === 'ALL' || status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const handleToggleStatus = async (tenantId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    await apiRequest(`/super-admin/tenants/${tenantId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus }),
    });
    await onRefresh();
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiRequest('/super-admin/tenants', {
        method: 'POST',
        body: JSON.stringify({
          brandName,
          ownerName,
          ownerEmail,
          ownerPassword,
          plan,
          monthlyPriceUsd: Number(monthlyPriceUsd),
          durationDays: Number(durationDays),
          maxStaff: Number(maxStaff),
          enabledModules,
        }),
      });
      setCreatedCreds({ brandName, email: ownerEmail, password: ownerPassword });
      setBrandName('');
      setOwnerName('');
      setOwnerEmail('');
      setOwnerPassword(generateStrongPassword());
      onCloseCreateModal();
      await onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleRenewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!renewTenant) return;
    setSubmitting(true);
    try {
      await apiRequest(`/super-admin/tenants/${renewTenant.id}/renew`, {
        method: 'POST',
        body: JSON.stringify({
          extendDays: Number(extendDays),
          recordPayment,
          amountUsd: renewTenant.subscription?.monthlyPriceUsd ?? 59,
          method: payMethod,
        }),
      });
      setRenewTenant(null);
      await onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTenant) return;
    setSubmitting(true);
    try {
      await apiRequest(`/super-admin/tenants/${resetTenant.id}/reset-password`, {
        method: 'POST',
        body: JSON.stringify({ newPassword }),
      });
      setCreatedCreds({
        brandName: resetTenant.name,
        email: resetTenant.contactEmail,
        password: newPassword,
      });
      setResetTenant(null);
      setNewPassword(generateStrongPassword());
      await onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const openEdit = (t: TenantRow) => {
    setEditTenant(t);
    setEditPlan(t.subscription?.plan ?? 'MONTHLY');
    setEditPrice(String(t.subscription?.monthlyPriceUsd ?? 59));
    setEditMaxStaff(String(t.maxStaff ?? 5));
    setEditModules(t.enabledModules?.length ? t.enabledModules : ERP_MODULES.map((m) => m.id));
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTenant) return;
    setSubmitting(true);
    try {
      await apiRequest(`/super-admin/tenants/${editTenant.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          plan: editPlan,
          monthlyPriceUsd: Number(editPrice),
          maxStaff: Number(editMaxStaff),
          enabledModules: editModules,
        }),
      });
      setEditTenant(null);
      await onRefresh();
    } finally {
      setSubmitting(false);
    }
  };

  const toggleModule = (list: string[], setList: (v: string[]) => void, id: string) => {
    if (list.includes(id)) {
      if (list.length === 1) return;
      setList(list.filter((m) => m !== id));
    } else {
      setList([...list, id]);
    }
  };

  const copyCredentials = () => {
    if (!createdCreds) return;
    navigator.clipboard.writeText(
      `Business OS Login\nBrand: ${createdCreds.brandName}\nEmail: ${createdCreds.email}\nPassword: ${createdCreds.password}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brand or owner email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm focus:outline-none focus:border-[#1677FF]"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {['ALL', 'ACTIVE', 'TRIAL', 'SUSPENDED'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                statusFilter === st
                  ? 'bg-[#1677FF] text-[#FEFEFE] border-[#1677FF]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-main)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Tenants Table */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-4 px-5">Business</th>
                <th className="py-4 px-5">Plan &amp; Expiry</th>
                <th className="py-4 px-5">Staff / Modules</th>
                <th className="py-4 px-5">Status</th>
                <th className="py-4 px-5 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)]">
              {filtered.map((t) => {
                const status = t.subscription?.status ?? 'SUSPENDED';
                const days = t.subscription ? daysUntil(t.subscription.endsAt) : 0;
                return (
                  <tr key={t.id} className="hover:bg-[var(--bg-hover)] transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{t.contactEmail}</div>
                    </td>
                    <td className="py-4 px-5">
                      <div className="font-medium">
                        {t.subscription?.plan} · ${t.subscription?.monthlyPriceUsd ?? 0}/mo
                      </div>
                      <div className={`text-xs ${days <= 7 ? 'text-amber-500 font-semibold' : 'text-[var(--text-muted)]'}`}>
                        {days <= 0 ? `Expired ${Math.abs(days)}d ago` : `${days} days left`}
                      </div>
                    </td>
                    <td className="py-4 px-5 text-xs text-[var(--text-muted)]">
                      <div>
                        {t._count?.memberships ?? 1} / {t.maxStaff} staff
                      </div>
                      <div>{t.enabledModules?.length ?? 14} / 14 modules</div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          status === 'ACTIVE'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : status === 'TRIAL'
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-red-500/15 text-red-500'
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex flex-wrap justify-end items-center gap-1.5">
                        <button
                          onClick={() => openEdit(t)}
                          title="Edit Plan & Modules"
                          className="p-2 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] transition"
                        >
                          <Settings2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setResetTenant(t);
                            setNewPassword(generateStrongPassword());
                          }}
                          title="Reset Owner Password"
                          className="p-2 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] transition"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setRenewTenant(t)}
                          className="px-3 py-1.5 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold transition"
                        >
                          Renew
                        </button>
                        <button
                          onClick={() => handleToggleStatus(t.id, status)}
                          className="px-3 py-1.5 rounded-lg border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold transition"
                        >
                          {status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </button>
                        <a
                          href={`${process.env.NEXT_PUBLIC_ERP_URL || 'http://localhost:3001'}?tenantId=${t.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#1677FF] text-[#FEFEFE] hover:bg-[#0e63db] text-xs font-semibold inline-flex items-center gap-1 transition"
                        >
                          ERP <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Business Tenant Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateTenant}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl"
          >
            <div>
              <h3 className="text-lg font-bold">Add Business Tenant</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Provision a new Clothing &amp; Fashion ERP workspace with plan limits and owner credentials.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <input
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Business Name"
                className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
              <input
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Owner Full Name"
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
              <input
                required
                type="email"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                placeholder="Owner Email"
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
              <div className="sm:col-span-2 flex gap-2">
                <input
                  required
                  minLength={6}
                  value={ownerPassword}
                  onChange={(e) => setOwnerPassword(e.target.value)}
                  placeholder="Owner Password"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono focus:outline-none focus:border-[#1677FF]"
                />
                <button
                  type="button"
                  onClick={() => setOwnerPassword(generateStrongPassword())}
                  className="px-3.5 py-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Generate
                </button>
              </div>
              <select
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              >
                <option value="TRIAL_14_DAYS">14-Day Trial</option>
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="ANNUAL">Annual</option>
                <option value="ENTERPRISE">Enterprise</option>
              </select>
              <input
                type="number"
                min={0}
                value={monthlyPriceUsd}
                onChange={(e) => setMonthlyPriceUsd(e.target.value)}
                placeholder="Price ($/mo)"
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
              <input
                type="number"
                min={1}
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                placeholder="Duration (Days)"
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
              <input
                type="number"
                min={1}
                value={maxStaff}
                onChange={(e) => setMaxStaff(e.target.value)}
                placeholder="Max Staff Limit"
                className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] focus:outline-none focus:border-[#1677FF]"
              />
            </div>

            {/* Enabled Modules Selector */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Enabled ERP Modules ({enabledModules.length}/14)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                {ERP_MODULES.map((m) => (
                  <label key={m.id} className="flex items-center gap-2 text-xs px-2 py-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enabledModules.includes(m.id)}
                      onChange={() => toggleModule(enabledModules, setEnabledModules, m.id)}
                      className="accent-[#1677FF]"
                    />
                    <span className="truncate">{m.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onCloseCreateModal}
                className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db]"
              >
                {submitting ? 'Creating...' : 'Create Tenant'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Copy Credentials Modal */}
      {createdCreds && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold">Credentials Ready</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Copy and share these login credentials securely with the business owner.
            </p>
            <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono text-xs space-y-1.5">
              <div>Brand: {createdCreds.brandName}</div>
              <div>Email: {createdCreds.email}</div>
              <div>Password: {createdCreds.password}</div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={copyCredentials}
                className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Credentials'}
              </button>
              <button
                onClick={() => setCreatedCreds(null)}
                className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Renew Subscription Modal */}
      {renewTenant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleRenewSubmit}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Renew — {renewTenant.name}</h3>
            <div className="space-y-3 text-sm">
              <select
                value={extendDays}
                onChange={(e) => setExtendDays(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              >
                <option value="30">Extend +30 Days (1 Month)</option>
                <option value="90">Extend +90 Days (Quarterly)</option>
                <option value="365">Extend +365 Days (1 Year)</option>
              </select>
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={recordPayment}
                  onChange={(e) => setRecordPayment(e.target.checked)}
                  className="accent-[#1677FF]"
                />
                Also record ${renewTenant.subscription?.monthlyPriceUsd ?? 59} payment in ledger
              </label>
              {recordPayment && (
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
                >
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="JAZZCASH">JazzCash</option>
                  <option value="EASYPAISA">EasyPaisa</option>
                  <option value="CARD">Card</option>
                  <option value="CASH">Cash</option>
                </select>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRenewTenant(null)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">
                Confirm Renewal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reset Owner Password Modal */}
      {resetTenant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleResetPasswordSubmit}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Reset Password — {resetTenant.name}</h3>
            <div className="flex gap-2">
              <input
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setNewPassword(generateStrongPassword())}
                className="px-3 py-2 rounded-xl border border-[var(--border-main)] text-xs font-semibold"
              >
                Generate
              </button>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setResetTenant(null)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">
                Reset Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Tenant Modal */}
      {editTenant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleEditSubmit}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Edit Tenant — {editTenant.name}</h3>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <select
                value={editPlan}
                onChange={(e) => setEditPlan(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              >
                <option value="TRIAL_14_DAYS">Trial</option>
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="ANNUAL">Annual</option>
                <option value="ENTERPRISE">Enterprise</option>
              </select>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                placeholder="$/mo"
                className="px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              />
              <input
                type="number"
                value={editMaxStaff}
                onChange={(e) => setEditMaxStaff(e.target.value)}
                placeholder="Max Staff"
                className="px-3 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto p-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
              {ERP_MODULES.map((m) => (
                <label key={m.id} className="flex items-center gap-2 text-xs px-2 py-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editModules.includes(m.id)}
                    onChange={() => toggleModule(editModules, setEditModules, m.id)}
                    className="accent-[#1677FF]"
                  />
                  <span className="truncate">{m.label}</span>
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditTenant(null)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
