import type { Locale } from '@/i18n/locales';

/** A value provided in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

/**
 * Verification status for business facts. Everything published on the site came from the
 * business's own website or booking system; `needs-owner-review` marks items the owner must
 * confirm before launch (see docs/CONTENT_INVENTORY.md).
 */
export type Verification = 'verified-source' | 'needs-owner-review';

export type TreatmentCategory = 'relaxation' | 'therapeutic' | 'traditional' | 'acupuncture' | 'couples';

export type TreatmentSlug =
  | 'signature-massage'
  | 'swedish-massage'
  | 'deep-tissue-massage'
  | 'shiatsu-massage'
  | 'tui-na-massage'
  | 'foot-reflexology'
  | 'prenatal-massage'
  | 'couples-massage'
  | 'acupuncture';

/**
 * How a session is booked.
 * - `online`: bookable through the verified online booking provider.
 * - `call`: the business asks guests to call to book.
 * - `call-or-text`: call or text (e.g. new acupuncture clients).
 * - `availability-only`: cannot be pre-booked; offered when a therapist is free.
 */
export type BookingMode = 'online' | 'call' | 'call-or-text' | 'availability-only';

export interface PriceOption {
  id: string;
  /** Session length in minutes. Acupuncture uses a range. */
  durationMin: number;
  durationMax?: number;
  /** Published cash rate in USD. */
  cash?: number;
  /** Published rate for all other payment methods in USD. */
  other?: number;
  /** Single published price where no cash/other split exists. */
  flat?: number;
  booking: BookingMode;
  note?: Localized;
  status: Verification;
}

export interface Treatment {
  slug: TreatmentSlug;
  category: TreatmentCategory;
  name: Localized;
  /** One-line poetic subtitle used in discovery and menus. */
  tagline: Localized;
  summary: Localized;
  /** Editorial body paragraphs for the treatment page. */
  body: Localized<string[]>;
  /** What to expect, in order. */
  ritual: Localized<string[]>;
  /** Practical, factual notes (restrictions, pressure, clothing). */
  notes: Localized<string[]>;
  prices: PriceOption[];
  /** When pricing is expressed relative to another treatment (e.g. deep tissue upgrade). */
  priceNote?: Localized;
  booking: { mode: BookingMode; note?: Localized };
  art: ArtKey;
  related: TreatmentSlug[];
  seo: { title: Localized; description: Localized };
  /** Internal note for the business owner — never rendered. */
  reviewNotes?: string[];
}

export type ArtKey = 'stones' | 'blossom' | 'ink' | 'garden' | 'couples-room';

export interface Enhancement {
  id: string;
  group: 'technique' | 'therapeutic';
  name: Localized;
  description: Localized;
  includes: Localized<string[]>;
  price: number;
  note?: Localized;
  status: Verification;
}

export interface Practitioner {
  slug: 'george-shi' | 'benjamin-leventer';
  name: string;
  /** Name as it should be rendered in Simplified Chinese contexts, only if supplied by the business. */
  credentials: string;
  role: Localized;
  shortBio: Localized;
  bio: Localized<string[]>;
  education: Localized<string[]>;
  languages?: Localized<string>;
  photo?: { src: string; alt: Localized; approved: boolean };
  status: Verification;
}

export interface Faq {
  id: string;
  group: 'general' | 'massage' | 'acupuncture' | 'booking' | 'visit';
  question: Localized;
  answer: Localized<string[]>;
}

export interface DayHours {
  /** 0 = Sunday … 6 = Saturday */
  day: number;
  opens: string; // "10:00"
  closes: string; // "21:00"
}

export interface HolidayClosure {
  id: string;
  name: Localized;
  /** A recurring rule (e.g. 4th Thursday of November) or fixed month/day. */
  rule:
    | { type: 'fixed'; month: number; day: number }
    | { type: 'nth-weekday'; month: number; weekday: number; nth: number };
}

export interface Announcement {
  id: string;
  message: Localized;
  link?: { href: string; label: Localized; external?: boolean };
  /** ISO dates (inclusive). The banner only shows inside this window. */
  startsOn: string;
  endsOn: string;
  active: boolean;
}
