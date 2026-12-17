import { localeTags, type Locale } from '@/i18n/locales';

export function formatPrice(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function telHref(e164: string) {
  return `tel:${e164}`;
}

export function smsHref(e164: string) {
  return `sms:${e164}`;
}
