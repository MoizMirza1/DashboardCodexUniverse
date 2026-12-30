'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { daysUntil, PaymentRow, TenantRow } from './types';

interface SubscriptionsTabProps {
  tenants: TenantRow[];
  payments: PaymentRow[];
  onRefresh: () => Promise<void>;
}

export function SubscriptionsTab({ tenants, payments, onRefresh }: SubscriptionsTabProps) {
  const [showModal, setShowModal] = useState(false);
  const [tenantId, setTenantId] = useState(tenants[0]?.id ?? '');
  const [amountUsd, setAmountUsd] = useState('59');
  const [method, setMethod] = useState('BANK_TRANSFER');
  const [referenceNo, setReferenceNo] = useState('');
  const [notes, setNotes] = useState('');
  const [autoExtendDays, setAutoExtendDays] = useState('30');
  const [saving, setSaving] = useState(false);

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/super-admin/payments', {
        method: 'POST',
        body: JSON.stringify({
          tenantId: tenantId || tenants[0]?.id,
          amountUsd: Number(amountUsd),
          method,
          referenceNo,
          notes,
          autoExtendDays: Number(autoExtendDays),
        }),
      });
      setReferenceNo('');
      setNotes('');
      setShowModal(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Subscriptions Overview */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border-main)] flex items-center justify-between gap-3">
          <h2 className="text-base font-bold">Active &amp; Upcoming Subscriptions</h2>
          <button
            onClick={() => {
              if (!tenantId && tenants[0]) setTenantId(tenants[0].id);
              setShowModal(true);
            }}
            className="px-4 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] inline-flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" /> Record Payment
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-6">Business</th>
                <th className="py-3.5 px-6">Plan</th>
                <th className="py-3.5 px-6">Expires On</th>
                <th className="py-3.5 px-6">Remaining</th>
                <th className="py-3.5 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)]">
              {tenants.map((t) => {
                const sub = t.subscription;
                const days = sub ? daysUntil(sub.endsAt) : 0;
                return (
                  <tr key={t.id} className="hover:bg-[var(--bg-hover)]">
                    <td className="py-3.5 px-6 font-semibold">{t.name}</td>
                    <td className="py-3.5 px-6">
                      {sub?.plan} (${sub?.monthlyPriceUsd ?? 0}/mo)
                    </td>
                    <td className="py-3.5 px-6 text-[var(--text-muted)]">
                      {sub ? new Date(sub.endsAt).toLocaleDateString() : '—'}
                    </td>
                    <td className={`py-3.5 px-6 font-semibold ${days <= 7 ? 'text-amber-500' : ''}`}>
                      {days <= 0 ? `Overdue ${Math.abs(days)}d` : `${days} days`}
                    </td>
                    <td className="py-3.5 px-6">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          sub?.status === 'ACTIVE'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-red-500/15 text-red-500'
                        }`}
                      >
                        {sub?.status ?? 'SUSPENDED'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment History Ledger */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[var(--border-main)]">
          <h2 className="text-base font-bold">Payment History Ledger</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6">Business</th>
                <th className="py-3.5 px-6">Method</th>
                <th className="py-3.5 px-6">Reference</th>
                <th className="py-3.5 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)]">
              {!payments.length ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[var(--text-muted)]">
                    No payments recorded yet.
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-[var(--bg-hover)]">
                    <td className="py-3.5 px-6 text-[var(--text-muted)]">
                      {new Date(p.paidAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-6 font-semibold">{p.tenant.name}</td>
                    <td className="py-3.5 px-6 text-xs font-mono">{p.method}</td>
                    <td className="py-3.5 px-6 text-[var(--text-muted)]">{p.referenceNo || '—'}</td>
                    <td className="py-3.5 px-6 text-right font-bold text-emerald-500">
                      +${p.amountUsd}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleRecordPayment}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Record SaaS Payment</h3>
            <div className="space-y-3 text-sm">
              <select
                required
                value={tenantId}
                onChange={(e) => setTenantId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              >
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  min={1}
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                  placeholder="Amount ($)"
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
                />
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
                >
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="JAZZCASH">JazzCash</option>
                  <option value="EASYPAISA">EasyPaisa</option>
                  <option value="CARD">Card</option>
                  <option value="CASH">Cash</option>
                </select>
              </div>
              <input
                value={referenceNo}
                onChange={(e) => setReferenceNo(e.target.value)}
                placeholder="Transaction / Receipt Ref # (optional)"
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              />
              <select
                value={autoExtendDays}
                onChange={(e) => setAutoExtendDays(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]"
              >
                <option value="30">Auto-extend subscription +30 days</option>
                <option value="90">Auto-extend subscription +90 days</option>
                <option value="365">Auto-extend subscription +365 days</option>
                <option value="0">Record payment only (do not extend)</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">
                {saving ? 'Saving...' : 'Save Payment'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
