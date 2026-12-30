'use client';

import React, { useState } from 'react';
import { ArrowRightCircle, Plus } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { StudioLeadRow, StudioProjectRow } from './types';

interface StudioTabProps {
  leads: StudioLeadRow[];
  projects: StudioProjectRow[];
  onRefresh: () => Promise<void>;
}

const LEAD_STATUSES = ['NEW', 'CONTACTED', 'MEETING', 'PROPOSAL_SENT', 'WON', 'LOST'];
const PROJECT_STATUSES = ['PLANNING', 'IN_PROGRESS', 'QA_REVIEW', 'COMPLETED', 'MAINTENANCE'];

export function StudioTab({ leads, projects, onRefresh }: StudioTabProps) {
  const [subTab, setSubTab] = useState<'leads' | 'projects'>('projects');
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showProjModal, setShowProjModal] = useState(false);

  // Lead form
  const [contactName, setContactName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [leadSource, setLeadSource] = useState('LinkedIn');
  const [leadAssigned, setLeadAssigned] = useState('Farhan');

  // Project form
  const [clientName, setClientName] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [projSource, setProjSource] = useState('LinkedIn');
  const [projAssigned, setProjAssigned] = useState('Anas, Taha');
  const [budgetUsd, setBudgetUsd] = useState('1000');
  const [paidUsd, setPaidUsd] = useState('0');
  const [saving, setSaving] = useState(false);

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/super-admin/studio/leads', {
        method: 'POST',
        body: JSON.stringify({
          contactName,
          businessName,
          contactInfo,
          source: leadSource,
          assignedTo: leadAssigned,
        }),
      });
      setContactName('');
      setBusinessName('');
      setContactInfo('');
      setShowLeadModal(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleLeadStatus = async (leadId: string, status: string) => {
    await apiRequest(`/super-admin/studio/leads/${leadId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  const handleConvertLead = async (leadId: string) => {
    await apiRequest(`/super-admin/studio/leads/${leadId}/convert`, {
      method: 'POST',
      body: JSON.stringify({ budgetUsd: 1000 }),
    });
    setSubTab('projects');
    await onRefresh();
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/super-admin/studio/projects', {
        method: 'POST',
        body: JSON.stringify({
          clientName,
          projectTitle,
          source: projSource,
          assignedTo: projAssigned,
          budgetUsd: Number(budgetUsd),
          paidUsd: Number(paidUsd),
        }),
      });
      setClientName('');
      setProjectTitle('');
      setShowProjModal(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleProjectStatus = async (projectId: string, status: string) => {
    await apiRequest(`/super-admin/studio/projects/${projectId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await onRefresh();
  };

  return (
    <div className="space-y-5">
      {/* Sub-Tab Switcher + Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-main)]">
          <button
            onClick={() => setSubTab('projects')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              subTab === 'projects' ? 'bg-[#1677FF] text-[#FEFEFE]' : 'text-[var(--text-muted)]'
            }`}
          >
            Client Projects ({projects.length})
          </button>
          <button
            onClick={() => setSubTab('leads')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              subTab === 'leads' ? 'bg-[#1677FF] text-[#FEFEFE]' : 'text-[var(--text-muted)]'
            }`}
          >
            Leads Pipeline ({leads.length})
          </button>
        </div>

        <button
          onClick={() => (subTab === 'leads' ? setShowLeadModal(true) : setShowProjModal(true))}
          className="px-4 py-2.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] inline-flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          {subTab === 'leads' ? 'Add Lead' : 'Add Project'}
        </button>
      </div>

      {/* Client Projects Grid */}
      {subTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((p) => {
            const remaining = Math.max(0, p.budgetUsd - (p.paidUsd ?? 0));
            return (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] hover:border-[#1677FF]/50 transition-all space-y-3.5 text-sm shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-base">{p.clientName}</div>
                    <div className="text-xs text-[var(--text-muted)]">{p.projectTitle}</div>
                  </div>
                  <select
                    value={p.status}
                    onChange={(e) => handleProjectStatus(p.id, e.target.value)}
                    className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-main)] text-xs font-semibold text-[#1677FF]"
                  >
                    {PROJECT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  Team: <span className="text-[var(--text-main)] font-medium">{p.assignedTo}</span> · Source: {p.source}
                </div>
                <div className="pt-3 border-t border-[var(--border-main)] grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="text-[var(--text-muted)]">Budget</div>
                    <div className="font-bold">${p.budgetUsd}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">Paid</div>
                    <div className="font-bold text-emerald-500">${p.paidUsd ?? 0}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">Remaining</div>
                    <div className="font-bold text-amber-500">${remaining}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Leads Pipeline Table */}
      {subTab === 'leads' && (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-subtle)] text-[var(--text-muted)] border-b border-[var(--border-main)] text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-5">Business / Contact</th>
                  <th className="py-3.5 px-5">Source</th>
                  <th className="py-3.5 px-5">Assigned</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-main)]">
                {!leads.length ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-[var(--text-muted)]">
                      No leads added yet.
                    </td>
                  </tr>
                ) : (
                  leads.map((l) => (
                    <tr key={l.id} className="hover:bg-[var(--bg-hover)]">
                      <td className="py-3.5 px-5">
                        <div className="font-semibold">{l.businessName}</div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {l.contactName} · {l.contactInfo}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-xs">{l.source}</td>
                      <td className="py-3.5 px-5 text-xs">{l.assignedTo}</td>
                      <td className="py-3.5 px-5">
                        <select
                          value={l.status}
                          onChange={(e) => handleLeadStatus(l.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-main)] text-xs font-semibold"
                        >
                          {LEAD_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {l.status !== 'WON' && (
                          <button
                            onClick={() => handleConvertLead(l.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#0e63db]"
                          >
                            Convert <ArrowRightCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateLead}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Add Studio Lead</h3>
            <div className="space-y-3 text-sm">
              <input required value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Business / Brand Name" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <input required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Contact Person Name" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <input required value={contactInfo} onChange={(e) => setContactInfo(e.target.value)} placeholder="Phone / WhatsApp / Email" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <div className="grid grid-cols-2 gap-3">
                <select value={leadSource} onChange={(e) => setLeadSource(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]">
                  <option>LinkedIn</option>
                  <option>Instagram</option>
                  <option>Facebook</option>
                  <option>Upwork</option>
                  <option>Fiverr</option>
                  <option>Referral</option>
                </select>
                <input required value={leadAssigned} onChange={(e) => setLeadAssigned(e.target.value)} placeholder="Assigned To" className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowLeadModal(false)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">Save Lead</button>
            </div>
          </form>
        </div>
      )}

      {/* Add Project Modal */}
      {showProjModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProject}
            className="animate-scale-in bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <h3 className="text-lg font-bold">Add Client Project</h3>
            <div className="space-y-3 text-sm">
              <input required value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Client Name" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <input required value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} placeholder="Project Title" className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              <div className="grid grid-cols-2 gap-3">
                <input required value={projSource} onChange={(e) => setProjSource(e.target.value)} placeholder="Source" className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
                <input required value={projAssigned} onChange={(e) => setProjAssigned(e.target.value)} placeholder="Assigned Team" className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" min={0} value={budgetUsd} onChange={(e) => setBudgetUsd(e.target.value)} placeholder="Budget ($)" className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
                <input type="number" min={0} value={paidUsd} onChange={(e) => setPaidUsd(e.target.value)} placeholder="Paid ($)" className="px-3 py-2.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)]" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowProjModal(false)} className="px-4 py-2 rounded-xl border border-[var(--border-main)] text-xs">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold">Create Project</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
