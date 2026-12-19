import type { Metadata } from 'next';
import { Libre_Baskerville, Source_Sans_3, Noto_Sans_Thai, Noto_Sans_Arabic } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import FloatingButtons from '@/components/FloatingButtons';
import { firmData } from '@/lib/data';
import { routing } from '@/i18n/routing';
import { isRtlLocale } from '@/lib/i18n';

const display = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-display',
});

const body = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  variable: '--font-thai',
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${firmData.contact.website}`),
  title: {
    default: `${firmData.name} | Bangkok Legal Services`,
    template: `%s | ${firmData.name}`,
  },
  description: firmData.tagline,
  keywords: firmData.seoKeywords,
  openGraph: {
    title: firmData.name,
    description: firmData.tagline,
    type: 'website',
    locale: 'en_US',
    siteName: firmData.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: firmData.name,
    description: firmData.tagline,
  },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const dir = isRtlLocale(locale) ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${display.variable} ${body.variable} ${notoSansThai.variable} ${notoSansArabic.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LegalService',
              name: firmData.name,
              description: firmData.tagline,
              address: {
                '@type': 'PostalAddress',
                streetAddress: '9 Soi Rama 9 (26), Thongphasit, Rama IX Rd',
                addressLocality: 'Huamark, Bang Kapi',
                addressRegion: 'Bangkok',
                postalCode: '10240',
                addressCountry: 'TH',
              },
              telephone: firmData.contact.phone,
              email: firmData.contact.email,
              url: `https://${firmData.contact.website}`,
              openingHours: 'Mo-Fr 09:00-17:00',
              priceRange: '$$',
            }),
          }}
        />
        <NextIntlClientProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieConsent />
            <FloatingButtons />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
