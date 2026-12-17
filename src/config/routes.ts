import type { TreatmentSlug } from '@/content/types';

/** Every public, indexable route (locale-less). Used by the sitemap, navigation and tests. */
export const staticRoutes = [
  '/',
  '/massage-therapy',
  '/acupuncture',
  '/practitioners',
  '/gift-certificates',
  '/etiquette-faq',
  '/contact',
  '/book',
  '/careers',
  '/privacy',
  '/terms',
] as const;

export type StaticRoute = (typeof staticRoutes)[number];

export const treatmentPath = (slug: TreatmentSlug) =>
  slug === 'acupuncture' ? '/acupuncture' : `/massage-therapy/${slug}`;

/**
 * Permanent redirects from the legacy Weebly site (all found in its sitemap and navigation).
 * Applied in next.config.ts before locale routing.
 */
export const legacyRedirects: Array<{ source: string; destination: string }> = [
  { source: '/index.html', destination: '/' },
  { source: '/massage.html', destination: '/massage-therapy' },
  { source: '/acupuncture.html', destination: '/acupuncture' },
  { source: '/spa-etiquette.html', destination: '/etiquette-faq' },
  { source: '/addressdirection.html', destination: '/contact' },
  { source: '/jobs.html', destination: '/careers' },
  { source: '/covid19.html', destination: '/etiquette-faq' },
  { source: '/wellness-suite.html', destination: '/massage-therapy' },
];
