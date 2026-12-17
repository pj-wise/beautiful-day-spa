import type { BookingProvider } from './types';

/**
 * Booker by Mindbody — the spa's existing provider.
 *
 * Verified December 2026:
 *  - https://go.booker.com/location/abeautifuldayspa/service-menu  (online booking; the legacy
 *    secure-booker.com/abeautifuldayspa/... URLs redirect here)
 *  - https://go.booker.com/location/abeautifuldayspa/buy/gift-certificate (gift certificate builder,
 *    email or print delivery, provider-hosted checkout)
 *  - Booking UI is English only (html lang="en-us").
 *  - "Therapists are assigned at random. To book a specific therapist, please text us."
 *  - Service-specific deep links were NOT verified, so every treatment opens the service menu.
 */
const LOCATION = process.env.NEXT_PUBLIC_BOOKER_LOCATION || 'abeautifuldayspa';
const BASE = `https://go.booker.com/location/${LOCATION}`;

export const bookerProvider: BookingProvider = {
  id: 'booker',
  displayName: 'Booker by Mindbody',
  capabilities: {
    therapistSelection: false,
    onlinePayments: true,
    locales: ['en'],
    serviceDeepLinks: false,
    giftCertificates: true,
  },
  bookingUrl: () => `${BASE}/service-menu`,
  giftCertificateUrl: () => `${BASE}/buy/gift-certificate`,
  serviceMenuUrl: () => `${BASE}/service-menu`,
};
