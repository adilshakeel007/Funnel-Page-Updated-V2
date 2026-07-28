import { Inter, Inter_Tight } from 'next/font/google';
import './globals.css';
import { faq } from '@/lib/content';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

// Replace with your production domain before deploying.
const SITE_URL = 'https://example.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Meta Ads for Realtors | Real Estate Lead Generation',
    template: '%s | Real Estate Lead Generation',
  },
  description:
    'Meta ads for realtors. Every seller lead answered in under 60 seconds, qualified against five written criteria, and booked on your calendar. You only pay for listing appointments that are actually held.',
  keywords: [
    'Meta Ads for Realtors',
    'Facebook Ads for Realtors',
    'real estate lead generation',
    'seller leads',
    'buyer leads',
    'listing leads',
    'real estate marketing',
    'listing appointments for realtors',
    'realtor marketing agency',
    'lead generation for real estate agents',
    'real estate CRM automation',
    'AI follow-up for realtors',
    'listing appointments',
  ],
  authors: [{ name: 'Adil' }],
  creator: 'Adil',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'The 60-Second Listing Engine',
    title: 'Meta Ads for Realtors | Qualified Listing Appointments, Pay Per Held Appointment',
    description:
      'Seller leads answered in under 60 seconds and booked on your calendar. Unqualified leads are free. No-shows are free. Live in 14 days or your setup fee is refunded.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meta Ads for Realtors | Real Estate Lead Generation',
    description:
      'Qualified listing appointments on your calendar. You only pay for the ones that actually happen.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  category: 'marketing',
};

export const viewport = {
  themeColor: '#04060d',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'The 60-Second Listing Engine',
      description:
        'Meta ads and AI follow-up systems that book qualified listing appointments for real estate agents.',
      url: SITE_URL,
      areaServed: [{ '@type': 'Country', name: 'United States' }],
      serviceType: [
        'Meta Ads for Realtors',
        'Real Estate Lead Generation',
        'Facebook Ads for Realtors',
        'Real Estate Marketing Automation',
      ],
      knowsAbout: ['Seller leads', 'Buyer leads', 'Listing appointments', 'Real estate CRM automation'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <body className="bg-ink text-white antialiased">
        {/*
          Runs before the rest of the body paints. Scroll-reveal styles are
          gated on this attribute, so a JS failure leaves the page readable
          instead of invisible.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-js','true')",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brand-500 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
