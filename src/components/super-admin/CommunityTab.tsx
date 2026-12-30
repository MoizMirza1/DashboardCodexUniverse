'use client';

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { apiRequest } from '@/lib/api';

interface CommunityTabProps {
  registrationMode: 'WAITLIST' | 'OPEN' | 'CLOSED';
  onRefresh: () => Promise<void>;
}

export function CommunityTab({ registrationMode, onRefresh }: CommunityTabProps) {
  const [saving, setSaving] = useState(false);

  const handleModeChange = async (mode: 'WAITLIST' | 'OPEN' | 'CLOSED') => {
    setSaving(true);
    try {
      await apiRequest('/super-admin/community/settings', {
        method: 'PATCH',
        body: JSON.stringify({ registrationMode: mode }),
      });
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-base font-bold">Codex Community Portal</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Access and govern the Codex Community dashboard directly as Super Admin.
          </p>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_COMMUNITY_URL || 'http://localhost:3002'}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] hover:bg-[#0e63db] text-sm font-semibold inline-flex items-center gap-2 transition shadow-md shadow-[#1677FF]/25 shrink-0"
        >
          <span>Open Community</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div>
          <h3 className="text-base font-bold">Member Registration Mode</h3>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">
            Control whether new learners and contributors can join Codex Community publicly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(['WAITLIST', 'OPEN', 'CLOSED'] as const).map((mode) => (
            <button
              key={mode}
              disabled={saving}
              onClick={() => handleModeChange(mode)}
              className={`p-4 rounded-xl border text-left transition ${
                registrationMode === mode
                  ? 'border-[#1677FF] bg-[#1677FF]/10'
                  : 'border-[var(--border-main)] bg-[var(--bg-subtle)] hover:border-[#1677FF]/40'
              }`}
            >
              <div className="text-sm font-bold">{mode}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                {mode === 'WAITLIST'
                  ? 'Collect waitlist requests before opening cohorts'
                  : mode === 'OPEN'
                  ? 'Allow direct public member registrations'
                  : 'Registrations paused temporarily'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
