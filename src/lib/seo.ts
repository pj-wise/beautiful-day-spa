import type { Metadata } from 'next';
import { siteUrl } from '@/config/site';
import { business } from '@/content/business';
import { defaultLocale, locales, localeTags, ogLocales, type Locale } from '@/i18n/locales';

/** Locale-aware absolute path: English is un-prefixed, others are prefixed. */
export function localizedPath(path: string, locale: Locale) {
  const clean = path === '/' ? '' : path;
  return locale === defaultLocale ? clean || '/' : `/${locale}${clean}`;
}

export function absoluteUrl(path: string, locale: Locale) {
  return `${siteUrl}${localizedPath(path, locale)}`;
}

/** hreflang alternates for a route, including x-default. */
export function alternatesFor(path: string, locale: Locale): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeTags[l]] = absoluteUrl(path, l);
  languages['x-default'] = absoluteUrl(path, defaultLocale);
  return { canonical: absoluteUrl(path, locale), languages };
}

export function pageMetadata({
  title,
  description,
  path,
  locale,
  image = '/og/og-default.jpg',
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  image?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      type: 'website',
      siteName: business.name,
      title,
      description,
      url: absoluteUrl(path, locale),
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: image, width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
