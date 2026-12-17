import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/locales';

export type LocaleParams = { params: Promise<{ locale: Locale }> };

/** Resolve the route locale and enable static rendering for it. */
export async function initPage({ params }: LocaleParams): Promise<Locale> {
  const { locale } = await params;
  setRequestLocale(locale);
  return locale;
}
