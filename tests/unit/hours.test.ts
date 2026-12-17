import { describe, expect, it } from 'vitest';
import { announcements } from '@/content/business';
import { isAnnouncementActive } from '@/lib/announcements';
import { formatTime, hasUniformHours, holidayDate, upcomingClosures } from '@/lib/hours';

describe('hours', () => {
  it('computes Thanksgiving as the fourth Thursday of November', () => {
    expect(holidayDate({ type: 'nth-weekday', month: 11, weekday: 4, nth: 4 }, 2026)).toEqual({ month: 11, day: 26 });
    expect(holidayDate({ type: 'nth-weekday', month: 11, weekday: 4, nth: 4 }, 2027)).toEqual({ month: 11, day: 25 });
  });

  it('lists upcoming closures soonest first', () => {
    const c = upcomingClosures(new Date(2026, 11, 17));
    expect(c.map((x) => x.id)).toEqual(['christmas', 'new-years', 'thanksgiving']);
    expect(c[0]!.date.getFullYear()).toBe(2026);
    expect(c[1]!.date.getFullYear()).toBe(2027);
  });

  it('formats opening hours per locale', () => {
    expect(hasUniformHours()).toBe(true);
    expect(formatTime('10:00', 'en-US')).toBe('10 AM');
    expect(formatTime('21:00', 'en-US')).toBe('9 PM');
  });
});

describe('announcements', () => {
  it('keeps the unconfirmed fire-relief note hidden', () => {
    for (const a of announcements) expect(isAnnouncementActive(a, new Date('2027-01-15T18:00:00Z'))).toBe(false);
  });

  it('respects the date window in Pacific time', () => {
    const a = { ...announcements[0]!, active: true, startsOn: '2027-01-01', endsOn: '2027-01-31' };
    expect(isAnnouncementActive(a, new Date('2027-01-01T09:00:00Z'))).toBe(true); // Jan 1, 1 AM PT
    expect(isAnnouncementActive(a, new Date('2027-01-01T07:00:00Z'))).toBe(false); // Dec 31, 11 PM PT
    expect(isAnnouncementActive(a, new Date('2027-02-01T09:00:00Z'))).toBe(false);
  });
});
