import { PortalLoginView } from '@/components/auth/PortalLoginView';

export default function BusinessOsLoginPage() {
  return (
    <PortalLoginView
      portal="business"
      badgeText="Codex Business OS"
      headlinePrimary="Run your brand,"
      headlineAccent="effortlessly."
      description="Clothing & Fashion ERP for orders, inventory, production, COD reconciliation, and finance."
      formTitle="Business OS Sign In"
      formSubtitle="Enter your store owner or staff credentials to open your ERP workspace."
    />
  );
}
