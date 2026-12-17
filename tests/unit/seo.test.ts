import { describe, expect, it } from 'vitest';
import { legacyRedirects, staticRoutes, treatmentPath } from '@/config/routes';
import { localBusinessJsonLd, serviceJsonLd } from '@/lib/jsonld';
import { alternatesFor, localizedPath } from '@/lib/seo';
import { getTreatment } from '@/content/treatments';
import sitemap from '@/app/sitemap';

describe('localized URLs', () => {
  it('keeps English un-prefixed and prefixes other locales', () => {
    expect(localizedPath('/', 'en')).toBe('/');
    expect(localizedPath('/contact', 'en')).toBe('/contact');
    expect(localizedPath('/', 'es')).toBe('/es');
    expect(localizedPath('/contact', 'zh-CN')).toBe('/zh-CN/contact');
  });

  it('emits hreflang alternates for all locales plus x-default', () => {
    const a = alternatesFor('/acupuncture', 'es')!;
    expect(a.canonical).toMatch(/\/es\/acupuncture$/);
    expect(Object.keys(a.languages!)).toEqual(['en-US', 'es-US', 'zh-CN', 'x-default']);
  });

  it('lists every route in every language in the sitemap', () => {
    const entries = sitemap();
    expect(entries).toHaveLength((staticRoutes.length + 8) * 3);
    expect(entries.every((e) => e.alternates?.languages && Object.keys(e.alternates.languages).length === 4)).toBe(
      true,
    );
  });
});

describe('legacy redirects', () => {
  it('maps every legacy .html page to a live route', () => {
    const live = new Set<string>(staticRoutes);
    for (const r of legacyRedirects) {
      expect(r.source).toMatch(/\.html$/);
      expect(live.has(r.destination)).toBe(true);
    }
    expect(legacyRedirects.map((r) => r.source)).toEqual(
      expect.arrayContaining([
        '/index.html',
        '/massage.html',
        '/acupuncture.html',
        '/spa-etiquette.html',
        '/addressdirection.html',
        '/jobs.html',
      ]),
    );
  });
});

describe('structured data', () => {
  it('describes the business without ratings or reviews', () => {
    const ld = JSON.stringify(localBusinessJsonLd('en'));
    expect(ld).toContain('965 E Colorado Blvd');
    expect(ld).toContain('"telephone":"+16265789999"');
    expect(ld).not.toMatch(/aggregateRating|"review"/);
  });

  it('only lists offers with published prices', () => {
    const couples = JSON.stringify(
      serviceJsonLd(getTreatment('couples-massage')!, 'en', treatmentPath('couples-massage')),
    );
    expect(couples).not.toMatch(/"price"/);
    const sig = JSON.stringify(
      serviceJsonLd(getTreatment('signature-massage')!, 'en', treatmentPath('signature-massage')),
    );
    expect(sig).toMatch(/"price":"?55/);
  });
});
