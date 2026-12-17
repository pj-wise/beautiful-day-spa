import type { Announcement } from '@/content/types';

/** Compares calendar dates in the spa's own time zone. */
export function pacificDateString(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function isAnnouncementActive(a: Announcement, date: Date): boolean {
  if (!a.active) return false;
  const today = pacificDateString(date);
  return today >= a.startsOn && today <= a.endsOn;
}
