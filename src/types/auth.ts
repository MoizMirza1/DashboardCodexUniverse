export type PlatformRole =
  | 'SUPER_ADMIN'
  | 'STUDIO_ADMIN'
  | 'STUDIO_MEMBER'
  | 'COMMUNITY_ADMIN'
  | 'COMMUNITY_MEMBER'
  | 'TENANT_USER';

export type TenantRole = 'TENANT_ADMIN' | 'TENANT_MANAGER' | 'TENANT_STAFF';

export interface TenantInfo {
  id: string;
  name: string;
  slug: string;
  role: TenantRole;
  allowedModules: string[];
  subscriptionStatus: string;
  subscriptionPlan: string;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string | null;
  platformRole: PlatformRole;
  lastLoginAt?: string | null;
  createdAt?: string | null;
  redirectTo?: string;
  tenant: TenantInfo | null;
}
