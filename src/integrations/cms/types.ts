import type { Locale } from '@/i18n/locales';
import type { Announcement, Enhancement, Faq, Practitioner, Treatment, TreatmentSlug } from '@/content/types';

/**
 * The single contract every content source implements. Pages and components only ever talk to a
 * ContentRepository, so swapping typed local content for a headless CMS (e.g. Sanity) is a
 * one-file change in `src/integrations/cms/index.ts`.
 */
export interface ContentRepository {
  readonly source: 'local' | 'sanity';
  getTreatments(): Promise<Treatment[]>;
  getTreatment(slug: TreatmentSlug): Promise<Treatment | undefined>;
  getEnhancements(): Promise<Enhancement[]>;
  getPractitioners(): Promise<Practitioner[]>;
  getFaqs(): Promise<Faq[]>;
  /** Announcements active on `date` (defaults to now). */
  getActiveAnnouncements(date?: Date): Promise<Announcement[]>;
}

export type { Locale };
