import { describe, expect, it } from 'vitest';
import { enhancements } from '@/content/enhancements';
import { practitioners } from '@/content/practitioners';
import { getTreatment, massageSlugs, treatments } from '@/content/treatments';
import { locales } from '@/i18n/locales';

/**
 * Content guard-rails from the brief: only published prices, no invented longer-session or couples
 * prices, no photos of real people unless approved, every string present in every language.
 */
describe('treatment content', () => {
  it('publishes only the verified 60- and 30-minute rates (plus the flat acupuncture fee)', () => {
    const durations = new Set(treatments.flatMap((t) => t.prices.map((p) => p.durationMin)));
    expect([...durations].sort((a, b) => a - b)).toEqual([30, 45, 60]);
    for (const t of treatments) for (const p of t.prices) expect(p.durationMin).not.toBeGreaterThan(60);
  });

  it('matches the prices published on the current website', () => {
    const sixty = (slug: string) => getTreatment(slug)?.prices.find((p) => p.durationMin === 60);
    expect(sixty('signature-massage')).toMatchObject({ cash: 55, other: 60, booking: 'online' });
    expect(sixty('swedish-massage')).toMatchObject({ cash: 55, other: 60, booking: 'online' });
    expect(sixty('foot-reflexology')).toMatchObject({ cash: 55, other: 60, booking: 'online' });
    expect(sixty('prenatal-massage')).toMatchObject({ cash: 65, other: 70, booking: 'online' });
    expect(sixty('tui-na-massage')).toMatchObject({ cash: 75, other: 80, booking: 'call' });
    expect(sixty('shiatsu-massage')).toMatchObject({ cash: 105, other: 110, booking: 'call' });
    expect(getTreatment('acupuncture')?.prices[0]).toMatchObject({
      flat: 80,
      durationMin: 45,
      durationMax: 60,
      booking: 'call-or-text',
    });
  });

  it('never publishes a couples or deep-tissue price (pricing note only)', () => {
    for (const slug of ['couples-massage', 'deep-tissue-massage']) {
      const t = getTreatment(slug)!;
      expect(t.prices).toHaveLength(0);
      expect(t.priceNote).toBeDefined();
    }
  });

  it('marks every 30-minute session as not bookable in advance', () => {
    const thirty = treatments.flatMap((t) => t.prices.filter((p) => p.durationMin === 30));
    expect(thirty.length).toBeGreaterThan(0);
    for (const p of thirty) expect(p.booking).toBe('availability-only');
  });

  it('books Shiatsu and Tui Na by phone and new acupuncture clients by call or text', () => {
    expect(getTreatment('shiatsu-massage')?.booking.mode).toBe('call');
    expect(getTreatment('tui-na-massage')?.booking.mode).toBe('call');
    expect(getTreatment('acupuncture')?.booking.mode).toBe('call-or-text');
  });

  it('has eight massage treatments with valid related links', () => {
    expect(massageSlugs).toHaveLength(8);
    for (const t of treatments) for (const r of t.related) expect(getTreatment(r)).toBeDefined();
  });

  it('provides every localized field in every language', () => {
    for (const t of treatments) {
      for (const l of locales) {
        expect(t.name[l], `${t.slug}.name.${l}`).toBeTruthy();
        expect(t.summary[l]).toBeTruthy();
        expect(t.body[l].length).toBe(t.body.en.length);
        expect(t.ritual[l].length).toBe(t.ritual.en.length);
        expect(t.notes[l].length).toBe(t.notes.en.length);
        expect(t.seo.title[l]).toBeTruthy();
      }
    }
    for (const e of enhancements) for (const l of locales) expect(e.name[l]).toBeTruthy();
  });

  it('does not show practitioner photos until real portraits are approved', () => {
    for (const p of practitioners) if (p.photo) expect(p.photo.approved).toBe(true);
  });
});
