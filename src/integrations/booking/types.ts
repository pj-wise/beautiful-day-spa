import type { Locale } from '@/i18n/locales';
import type { BookingMode, TreatmentSlug } from '@/content/types';

/**
 * Provider-agnostic booking contract. Components never hard-code a booking URL: they ask the
 * active provider. Switching from Booker to another platform means implementing this interface
 * and changing one line in `index.ts`.
 */
export interface BookingCapabilities {
  /** Can guests choose a therapist inside the provider's flow? */
  therapistSelection: boolean;
  /** Does the provider take deposits / payment online? (We never collect card data ourselves.) */
  onlinePayments: boolean;
  /** Languages the provider's booking UI is verified to support. */
  locales: Locale[];
  /** Whether deep links to a single service have been verified. */
  serviceDeepLinks: boolean;
  /** Whether gift certificates can be bought through the provider. */
  giftCertificates: boolean;
}

export interface BookingTarget {
  kind: 'external' | 'phone' | 'sms';
  href: string;
  /** True when the link leaves this website (opens the provider). */
  external: boolean;
}

export interface BookingProvider {
  readonly id: string;
  readonly displayName: string;
  readonly capabilities: BookingCapabilities;
  /** Entry point for booking a massage or acupuncture appointment online. */
  bookingUrl(options?: { treatment?: TreatmentSlug; locale?: Locale }): string;
  giftCertificateUrl(options?: { locale?: Locale }): string;
  /** Business hours/contact page on the provider (used for cross-checking only). */
  serviceMenuUrl(): string;
}

/** Decide how a guest books a given treatment, honouring the business's booking rules. */
export interface ResolvedBookingAction {
  mode: BookingMode;
  primary: BookingTarget;
  secondary?: BookingTarget;
}
