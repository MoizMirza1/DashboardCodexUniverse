import { PortalLoginView } from '@/components/auth/PortalLoginView';

export default function LoginPage() {
  return (
    <PortalLoginView
      badgeText="Codex Universe"
      headlinePrimary="Your workspace,"
      headlineAccent="reimagined."
      description="Fast, secure, and built to scale with your operations — sign in to pick up right where you left off."
      formTitle="Sign in"
      formSubtitle="Enter your email and password to access your account."
    />
  );
}
