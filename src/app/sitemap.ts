import type { MetadataRoute } from 'next';
import { staticRoutes, treatmentPath } from '@/config/routes';
import { massageSlugs } from '@/content/treatments';
import { locales, localeTags } from '@/i18n/locales';
import { absoluteUrl } from '@/lib/seo';

/** One entry per route and locale, each listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticRoutes, ...massageSlugs.map(treatmentPath)];
  const now = new Date();
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(path, locale),
      lastModified: now,
      changeFrequency: path === '/' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '/' ? 1 : path.startsWith('/massage-therapy/') ? 0.7 : 0.8,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [localeTags[l], absoluteUrl(path, l)]),
          ['x-default', absoluteUrl(path, 'en')],
        ]),
      },
    })),
  );
}
