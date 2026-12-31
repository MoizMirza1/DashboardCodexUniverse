import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { WhatsAppChatWidget } from '@/components/ui/WhatsAppChatWidget';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/constants/site';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://codexuniverse.com';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo-icon.png`,
  description: SITE_CONFIG.description,
  sameAs: SOCIAL_LINKS.map((item) => item.href),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+92-330-1270144',
    contactType: 'customer service',
  },
};

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-black text-brand-white font-display overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Navbar />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
      <ScrollToTop />
      <WhatsAppChatWidget />
    </div>
  );
}
