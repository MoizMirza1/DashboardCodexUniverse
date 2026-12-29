import { AuthUser } from '@/types/auth';

export type DashboardKey = 'super-admin' | 'erp' | 'community';

export function canAccessDashboard(user: AuthUser | null, dashboard: DashboardKey): boolean {
  if (!user) return false;

  // SUPER_ADMIN has parental governance access across all 3 dashboards
  if (user.platformRole === 'SUPER_ADMIN') return true;

  if (dashboard === 'super-admin') {
    return user.platformRole === 'STUDIO_ADMIN' || user.platformRole === 'STUDIO_MEMBER';
  }

  if (dashboard === 'erp') {
    return user.platformRole === 'TENANT_USER' && Boolean(user.tenant);
  }

  if (dashboard === 'community') {
    return (
      user.platformRole === 'COMMUNITY_ADMIN' ||
      user.platformRole === 'COMMUNITY_MEMBER'
    );
  }

  return false;
}

export const ERP_MODULES = [
  { id: 'dashboard', label: '01 · Dashboard' },
  { id: 'products', label: '02 · Products & Variants' },
  { id: 'inventory', label: '03 · Inventory' },
  { id: 'orders', label: '04 · Orders' },
  { id: 'customers', label: '05 · Customers' },
  { id: 'suppliers', label: '06 · Suppliers' },
  { id: 'production', label: '07 · Production & Printing' },
  { id: 'courier', label: '08 · Courier Tracking' },
  { id: 'cod', label: '09 · COD Reconciliation' },
  { id: 'returns', label: '10 · Returns & Exchanges' },
  { id: 'finance', label: '11 · Finance & Ledger' },
  { id: 'marketing', label: '12 · Marketing Spend' },
  { id: 'reports', label: '13 · Reports' },
  { id: 'employees', label: '14 · Staff & RBAC' },
] as const;
