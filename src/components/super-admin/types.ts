export interface TenantRow {
  id: string;
  name: string;
  slug: string;
  industry: string;
  contactEmail: string;
  maxStaff: number;
  enabledModules: string[];
  isActive: boolean;
  createdAt: string;
  subscription: {
    id: string;
    plan: string;
    status: string;
    monthlyPriceUsd: number;
    startsAt: string;
    endsAt: string;
  } | null;
  _count: {
    memberships: number;
  };
}

export interface PaymentRow {
  id: string;
  tenantId: string;
  amountUsd: number;
  method: string;
  referenceNo: string | null;
  notes: string | null;
  paidAt: string;
  tenant: { id: string; name: string };
  recordedBy: { fullName: string };
}

export interface StudioLeadRow {
  id: string;
  contactName: string;
  businessName: string;
  contactInfo: string;
  source: string;
  assignedTo: string;
  status: string;
  notes: string | null;
  createdAt: string;
}

export interface StudioProjectRow {
  id: string;
  clientName: string;
  projectTitle: string;
  source: string;
  assignedTo: string;
  status: string;
  budgetUsd: number;
  paidUsd: number;
  createdAt: string;
}

export interface TeamMemberRow {
  id: string;
  fullName: string;
  email: string;
  platformRole: string;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AuditLogRow {
  id: string;
  action: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  actor: { fullName: string; email: string };
  tenant: { name: string } | null;
}

export interface SuperAdminData {
  kpis: {
    totalTenants: number;
    activeTenants: number;
    suspendedTenants: number;
    expiringSoonCount: number;
    monthlyMrrUsd: number;
    collectedThisMonthUsd: number;
    studioProjectsCount: number;
    openLeadsCount: number;
    totalUsers: number;
  };
  expiringSoon: TenantRow[];
  tenants: TenantRow[];
  payments: PaymentRow[];
  studioLeads: StudioLeadRow[];
  studioProjects: StudioProjectRow[];
  teamMembers: TeamMemberRow[];
  auditLogs: AuditLogRow[];
  communityRegistrationMode: 'WAITLIST' | 'OPEN' | 'CLOSED';
}

export function generateStrongPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$';
  let pwd = '';
  for (let i = 0; i < 12; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
}

export function daysUntil(isoDate: string): number {
  const diff = new Date(isoDate).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
