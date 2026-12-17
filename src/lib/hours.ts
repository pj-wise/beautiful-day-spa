import { holidayClosures, openingHours } from '@/content/business';
import type { HolidayClosure } from '@/content/types';

/** Resolve a holiday rule to a concrete date in a given year (month is 1-based). */
export function holidayDate(rule: HolidayClosure['rule'], year: number): { month: number; day: number } {
  if (rule.type === 'fixed') return { month: rule.month, day: rule.day };
  const first = new Date(Date.UTC(year, rule.month - 1, 1)).getUTCDay();
  const offset = (rule.weekday - first + 7) % 7;
  return { month: rule.month, day: 1 + offset + (rule.nth - 1) * 7 };
}

/** Upcoming holiday closures (next occurrence of each), soonest first. */
export function upcomingClosures(from: Date = new Date()) {
  const y = from.getFullYear();
  return holidayClosures
    .map((h) => {
      for (const year of [y, y + 1]) {
        const { month, day } = holidayDate(h.rule, year);
        const date = new Date(year, month - 1, day);
        if (date >= new Date(from.getFullYear(), from.getMonth(), from.getDate())) return { ...h, date };
      }
      const { month, day } = holidayDate(h.rule, y + 1);
      return { ...h, date: new Date(y + 1, month - 1, day) };
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** True when every day shares the same hours — lets the UI say "Every day, 10 AM – 9 PM". */
export function hasUniformHours() {
  const first = openingHours[0];
  return !!first && openingHours.every((h) => h.opens === first.opens && h.closes === first.closes);
}

export function formatTime(hhmm: string, locale: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date(Date.UTC(2020, 0, 1, h ?? 0, m ?? 0));
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: m ? '2-digit' : undefined,
    timeZone: 'UTC',
  }).format(d);
}
