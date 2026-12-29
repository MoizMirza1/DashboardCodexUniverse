import { PortalLoginView } from '@/components/auth/PortalLoginView';

export default function SuperAdminLoginPage() {
  return (
    <PortalLoginView
      portal="admin"
      badgeText="Codex Universe · Admin"
      headlinePrimary="Command center,"
      headlineAccent="unified."
      description="Authorized access for Codex Universe Super Admin and internal operations team."
      formTitle="Admin Sign In"
      formSubtitle="Sign in with your Codex Universe internal administrator credentials."
    />
  );
}
