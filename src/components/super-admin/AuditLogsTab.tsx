'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { AuditLogRow } from './types';

interface AuditLogsTabProps {
  logs: AuditLogRow[];
}

export function AuditLogsTab({ logs }: AuditLogsTabProps) {
  const [query, setQuery] = useState('');

  const filtered = logs.filter((l) => {
    const q = query.toLowerCase();
    return (
      l.action.toLowerCase().includes(q) ||
      l.actor.fullName.toLowerCase().includes(q) ||
      (l.tenant?.name || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-3" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by action, admin, or tenant..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)] text-sm focus:outline-none focus:border-[#1677FF]"
        />
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5">Timestamp</th>
                <th className="py-3.5 px-5">Actor</th>
                <th className="py-3.5 px-5">Action</th>
                <th className="py-3.5 px-5">Target Tenant</th>
                <th className="py-3.5 px-5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)]">
              {!filtered.length ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-[var(--text-muted)]">
                    No audit logs matching filter.
                  </td>
                </tr>
              ) : (
                filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-[var(--bg-hover)] text-xs">
                    <td className="py-3.5 px-5 text-[var(--text-muted)] whitespace-nowrap">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[var(--text-main)]">{log.actor.fullName}</div>
                      <div className="text-[var(--text-muted)]">{log.actor.email}</div>
                    </td>
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#1677FF]">
                      {log.action}
                    </td>
                    <td className="py-3.5 px-5">{log.tenant?.name || 'Platform'}</td>
                    <td className="py-3.5 px-5 font-mono text-[var(--text-muted)] max-w-xs truncate">
                      {log.metadata ? JSON.stringify(log.metadata) : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
