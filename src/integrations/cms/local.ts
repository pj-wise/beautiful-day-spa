import 'server-only';
import { announcements } from '@/content/business';
import { enhancements } from '@/content/enhancements';
import { faqs } from '@/content/faqs';
import { practitioners } from '@/content/practitioners';
import { treatments } from '@/content/treatments';
import { isAnnouncementActive } from '@/lib/announcements';
import type { ContentRepository } from './types';

/** Typed, version-controlled content shipped with the site. */
export const localRepository: ContentRepository = {
  source: 'local',
  getTreatments: async () => treatments,
  getTreatment: async (slug) => treatments.find((t) => t.slug === slug),
  getEnhancements: async () => enhancements,
  getPractitioners: async () => practitioners,
  getFaqs: async () => faqs,
  getActiveAnnouncements: async (date = new Date()) => announcements.filter((a) => isAnnouncementActive(a, date)),
};
