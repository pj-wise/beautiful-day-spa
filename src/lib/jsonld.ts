import { siteUrl } from '@/config/site';
import { business, openingHours } from '@/content/business';
import type { Practitioner, Treatment } from '@/content/types';
import { localeTags, type Locale } from '@/i18n/locales';
import { absoluteUrl } from './seo';

/*
 * Structured data built only from verified business facts. No aggregateRating or review markup is
 * emitted — there is no authorized review source yet.
 */
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const businessId = `${siteUrl}/#business`;
export const websiteId = `${siteUrl}/#website`;

export function localBusinessJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': ['DaySpa', 'HealthAndBeautyBusiness'],
    '@id': businessId,
    name: business.name,
    url: absoluteUrl('/', locale),
    telephone: business.phone.e164,
    email: business.email,
    image: `${siteUrl}/og/og-default.jpg`,
    logo: `${siteUrl}/icons/icon-512.png`,
    priceRange: business.priceRange,
    foundingDate: String(business.foundedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.latitude, longitude: business.geo.longitude },
    openingHoursSpecification: openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${DAY[h.day]}`,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [business.social.facebook],
    founder: { '@type': 'Person', name: 'JianMin (George) Shi' },
    paymentAccepted: 'Cash, Credit Card',
    inLanguage: localeTags[locale],
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: siteUrl,
    name: business.name,
    inLanguage: localeTags[locale],
    publisher: { '@id': businessId },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: business.name,
    url: siteUrl,
    logo: `${siteUrl}/icons/icon-512.png`,
    telephone: business.phone.e164,
    sameAs: [business.social.facebook],
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path, locale),
    })),
  };
}

export function serviceJsonLd(t: Treatment, locale: Locale, path: string) {
  // Offers use the published cash and card rates; treatments without verified prices get none.
  const offers = t.prices.flatMap((p) => {
    const amounts =
      p.flat != null
        ? [{ price: p.flat, label: '' }]
        : [
            ...(p.cash != null ? [{ price: p.cash, label: 'cash' }] : []),
            ...(p.other != null ? [{ price: p.other, label: 'other payment' }] : []),
          ];
    return amounts.map((a) => ({
      '@type': 'Offer',
      price: a.price,
      priceCurrency: 'USD',
      name: `${t.name[locale]} — ${p.durationMax ? `${p.durationMin}–${p.durationMax}` : p.durationMin} min${a.label ? ` (${a.label})` : ''}`,
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(path, locale),
    }));
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.name[locale],
    description: t.summary[locale],
    serviceType: t.name.en,
    url: absoluteUrl(path, locale),
    provider: { '@id': businessId },
    areaServed: { '@type': 'City', name: 'Pasadena' },
    ...(offers.length ? { offers } : {}),
  };
}

export function personJsonLd(p: Practitioner, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    honorificSuffix: p.credentials,
    jobTitle: p.role[locale],
    worksFor: { '@id': businessId },
    url: absoluteUrl('/practitioners', locale) + `#${p.slug}`,
  };
}

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}
