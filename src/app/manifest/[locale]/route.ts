import { getTranslations } from 'next-intl/server';
import { isLocale, locales, localizedManifestStartUrl } from './shared';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Localized web app manifest: /manifest/en, /manifest/es, /manifest/zh-CN */
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : 'en';
  const t = await getTranslations({ locale, namespace: 'pwa' });
  const tm = await getTranslations({ locale, namespace: 'meta' });
  const manifest = {
    id: '/',
    name: tm('siteName'),
    short_name: 'Beautiful Day',
    description: t('installBody'),
    lang: locale,
    dir: 'ltr',
    start_url: localizedManifestStartUrl(locale),
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#F8F5EE',
    theme_color: '#F8F5EE',
    categories: ['health', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
