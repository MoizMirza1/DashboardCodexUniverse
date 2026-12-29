import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';

export const metadata: Metadata = {
  title: 'Codex Universe — Studio · Business OS · Community',
  description:
    'Build. Innovate. Connect. Unified platform for Codex Studio, Clothing & Fashion Business OS ERP, and Codex Community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="antialiased bg-[var(--bg-main)] text-[var(--text-main)] min-h-screen">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
