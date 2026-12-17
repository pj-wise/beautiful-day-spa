import { getLocale, getTranslations } from 'next-intl/server';
import { providerLacksLocale } from '@/integrations/booking';
import type { Locale } from '@/i18n/locales';

/** Honest, factual notes shown near online booking actions. */
export async function BookingNotes({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const t = await getTranslations('booking');
  const locale = (await getLocale()) as Locale;
  const notes = [
    t('externalNote'),
    ...(providerLacksLocale(locale) ? [t('englishOnly')] : []),
    ...(compact ? [] : [t('therapistRandom'), t('noConfirmation')]),
  ];
  return (
    <ul className={`space-y-1.5 text-sm text-text-muted ${className}`}>
      {notes.map((n) => (
        <li key={n} className="flex gap-2.5">
          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-sakura" />
          <span>{n}</span>
        </li>
      ))}
    </ul>
  );
}
