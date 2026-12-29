import { PortalLoginView } from '@/components/auth/PortalLoginView';

export default function CommunityLoginPage() {
  return (
    <PortalLoginView
      portal="community"
      badgeText="Codex Community"
      headlinePrimary="Build real skills,"
      headlineAccent="prove impact."
      description="Sign in to access supervised projects, learning tracks, and your verified Impact Passport."
      formTitle="Community Sign In"
      formSubtitle="Enter your member or mentor credentials to continue."
    />
  );
}
