import { business } from '@/content/business';
import type { BookingMode, Treatment } from '@/content/types';
import type { Locale } from '@/i18n/locales';
import { smsHref, telHref } from '@/lib/format';
import { bookerProvider } from './booker';
import type { BookingProvider, ResolvedBookingAction } from './types';

export const bookingProvider: BookingProvider = bookerProvider;

const phone = { kind: 'phone', href: telHref(business.phone.e164), external: false } as const;
const sms = { kind: 'sms', href: smsHref(business.phone.e164), external: false } as const;

/** How to book a given mode — online modes fall back to the phone, never to a fake flow. */
export function resolveBooking(
  mode: BookingMode,
  opts: { treatment?: Treatment; locale?: Locale } = {},
): ResolvedBookingAction {
  switch (mode) {
    case 'online':
      return {
        mode,
        primary: {
          kind: 'external',
          href: bookingProvider.bookingUrl({ treatment: opts.treatment?.slug, locale: opts.locale }),
          external: true,
        },
        secondary: phone,
      };
    case 'call':
      return { mode, primary: phone, secondary: sms };
    case 'call-or-text':
      return { mode, primary: phone, secondary: sms };
    case 'availability-only':
      return { mode, primary: phone };
  }
}

/** True when the provider's booking UI is not available in the visitor's language. */
export function providerLacksLocale(locale: Locale) {
  return !bookingProvider.capabilities.locales.includes(locale);
}

export type { BookingProvider, ResolvedBookingAction };
