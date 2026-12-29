import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Codex Universe — Studio · Business OS · Community',
  description: 'Build. Innovate. Connect. Unified platform for Codex Studio, Clothing & Fashion Business OS ERP, and Codex Community.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#181815] text-[#FEFEFE] min-h-screen">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
