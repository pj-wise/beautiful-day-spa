import type { Locale } from '@/i18n/locales';
import type { ArtKey, BookingMode, Treatment, TreatmentCategory, TreatmentSlug } from '@/content/types';
import { formatPrice } from '@/lib/format';
import { treatmentPath } from '@/config/routes';

/** Serializable, single-locale shape passed to client components. */
export type TreatmentCard = {
  slug: TreatmentSlug;
  category: TreatmentCategory;
  name: string;
  tagline: string;
  summary: string;
  href: string;
  art: ArtKey;
  bookingMode: BookingMode;
  /** "from $55" style label built only from published prices; null when none are published. */
  fromCash: string | null;
  durationLabel: string | null;
  priceNote: string | null;
};

export function toCard(t: Treatment, locale: Locale): TreatmentCard {
  const bookable = t.prices.filter((p) => p.booking !== 'availability-only');
  const cashes = bookable.map((p) => p.cash ?? p.flat).filter((n): n is number => typeof n === 'number');
  const first = bookable[0];
  return {
    slug: t.slug,
    category: t.category,
    name: t.name[locale],
    tagline: t.tagline[locale],
    summary: t.summary[locale],
    href: treatmentPath(t.slug),
    art: t.art,
    bookingMode: t.booking.mode,
    fromCash: cashes.length ? formatPrice(Math.min(...cashes), locale) : null,
    durationLabel: first
      ? first.durationMax
        ? `${first.durationMin}–${first.durationMax}`
        : String(first.durationMin)
      : null,
    priceNote: t.priceNote?.[locale] ?? null,
  };
}

export const categoryOrder: TreatmentCategory[] = [
  'relaxation',
  'therapeutic',
  'traditional',
  'acupuncture',
  'couples',
];
