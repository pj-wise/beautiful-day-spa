import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Script from 'next/script';
import { MotionPreferenceProvider, motionBootScript } from '@/components/animation/MotionPreference';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { PwaManager } from '@/components/pwa/PwaManager';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteUrl } from '@/config/site';
import { routing } from '@/i18n/routing';
import type { Locale } from '@/i18n/locales';
import { analyticsConfig } from '@/integrations/analytics/config';
import { organizationJsonLd, websiteJsonLd } from '@/lib/jsonld';
import { cormorant, manrope, notoSansSC, notoSerifSC } from '../fonts';

// Re-render static pages daily so dates (holiday closures, footer year) stay current.
export const revalidate = 86400;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#F8F5EE',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'meta' });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('homeTitle'), template: t('titleTemplate') },
    description: t('homeDescription'),
    applicationName: t('siteName'),
    manifest: `/manifest/${locale}`,
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icons/favicon-48.png', sizes: '48x48', type: 'image/png' },
      ],
      apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
    },
    appleWebApp: { capable: true, title: 'Beautiful Day', statusBarStyle: 'default' },
    formatDetection: { telephone: false, address: false, email: false },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'a11y' });

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${manrope.variable} ${notoSerifSC.variable} ${notoSansSC.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script id="motion-boot" strategy="beforeInteractive">
          {motionBootScript}
        </Script>
        <JsonLd data={[websiteJsonLd(locale), organizationJsonLd()]} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 bg-sumi px-5 py-3 font-semibold text-washi transition-transform focus-visible:translate-y-0"
        >
          {t('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <MotionPreferenceProvider>
            <AnnouncementBar />
            <SiteHeader />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <SiteFooter />
            <MobileActionBar />
            <PwaManager />
          </MotionPreferenceProvider>
        </NextIntlClientProvider>
        {analyticsConfig.provider === 'plausible' ? (
          <Script
            defer
            data-domain={analyticsConfig.domain}
            src="https://plausible.io/js/script.tagged-events.js"
            strategy="afterInteractive"
          />
        ) : null}
        {analyticsConfig.provider === 'umami' && analyticsConfig.umamiScriptUrl ? (
          <Script
            defer
            src={analyticsConfig.umamiScriptUrl}
            data-website-id={analyticsConfig.umamiWebsiteId}
            data-do-not-track="true"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
