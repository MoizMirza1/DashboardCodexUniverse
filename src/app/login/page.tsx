import { PortalLoginView } from '@/components/auth/PortalLoginView';

export default function LoginPage() {
  return (
    <PortalLoginView
      badgeText="Codex Universe"
      headlinePrimary="Your workspace,"
      headlineAccent="reimagined."
      description="Sign in with your Codex Universe credentials — you will be taken straight to your assigned workspace."
      formTitle="Sign In"
      formSubtitle="Enter your email and password to continue."
    />
  );
}
