export const locales = ['en', 'es', 'zh-CN'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Native-language labels for the language selector (never flags). */
export const localeLabels: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  'zh-CN': '简体中文',
};

/** BCP 47 tags used for <html lang>, hreflang and Intl formatting. */
export const localeTags: Record<Locale, string> = {
  en: 'en-US',
  es: 'es-US',
  'zh-CN': 'zh-CN',
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_US',
  'zh-CN': 'zh_CN',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
