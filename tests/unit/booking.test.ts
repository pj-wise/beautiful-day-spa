import { describe, expect, it } from 'vitest';
import { getTreatment } from '@/content/treatments';
import { bookingProvider, providerLacksLocale, resolveBooking } from '@/integrations/booking';

describe('booking adapter', () => {
  it('sends online bookings to the verified Booker service menu, with the phone as a fallback', () => {
    const r = resolveBooking('online', { treatment: getTreatment('signature-massage'), locale: 'en' });
    expect(r.primary).toEqual({
      kind: 'external',
      href: 'https://go.booker.com/location/abeautifuldayspa/service-menu',
      external: true,
    });
    expect(r.secondary?.href).toBe('tel:+16265789999');
  });

  it('never produces an online link for call-to-book or availability-only services', () => {
    for (const mode of ['call', 'call-or-text', 'availability-only'] as const) {
      const r = resolveBooking(mode);
      expect(r.primary.kind).toBe('phone');
      expect(r.primary.external).toBe(false);
      expect(r.secondary?.kind ?? 'none').not.toBe('external');
    }
  });

  it('offers text messaging for call and call-or-text modes', () => {
    expect(resolveBooking('call-or-text').secondary?.href).toBe('sms:+16265789999');
  });

  it('uses the verified gift certificate URL', () => {
    expect(bookingProvider.giftCertificateUrl()).toBe(
      'https://go.booker.com/location/abeautifuldayspa/buy/gift-certificate',
    );
  });

  it('only claims English support for the external booking site', () => {
    expect(providerLacksLocale('en')).toBe(false);
    expect(providerLacksLocale('es')).toBe(true);
    expect(providerLacksLocale('zh-CN')).toBe(true);
    expect(bookingProvider.capabilities.therapistSelection).toBe(false);
  });
});
