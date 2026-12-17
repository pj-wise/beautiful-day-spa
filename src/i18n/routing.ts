import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from './locales';

export const routing = defineRouting({
  locales,
  defaultLocale,
  // English keeps the existing un-prefixed URLs (preserving SEO equity); /es and /zh-CN are prefixed.
  localePrefix: 'as-needed',
  localeCookie: {
    // Remember an explicit language choice for a year.
    maxAge: 60 * 60 * 24 * 365,
  },
});
