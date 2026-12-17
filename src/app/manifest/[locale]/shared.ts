import { isLocale, locales, type Locale } from '@/i18n/locales';

export { isLocale, locales };

export function localizedManifestStartUrl(locale: Locale) {
  return locale === 'en' ? '/?source=pwa' : `/${locale}?source=pwa`;
}
