import { AuthUser } from '@/types/auth';

export type DashboardKey = 'super-admin' | 'erp' | 'community';

export function canAccessDashboard(user: AuthUser | null, dashboard: DashboardKey): boolean {
  if (!user) return false;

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
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'products', label: 'Products & Variants' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'orders', label: 'Orders' },
  { id: 'customers', label: 'Customers' },
  { id: 'suppliers', label: 'Suppliers' },
  { id: 'production', label: 'Production' },
  { id: 'courier', label: 'Courier Management' },
  { id: 'cod', label: 'COD Management' },
  { id: 'returns', label: 'Returns & Exchanges' },
  { id: 'finance', label: 'Finance' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'reports', label: 'Reports' },
  { id: 'employees', label: 'Employees' },
] as const;
