import { getTranslations } from 'next-intl/server';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import type { Practitioner } from '@/content/types';
import type { Locale } from '@/i18n/locales';

/** "JianMin (George) Shi" → "GS"; "Benjamin Leventer" → "BL". */
function monogram(name: string) {
  const nick = name.match(/\(([^)]+)\)/)?.[1];
  const words = name
    .replace(/\([^)]*\)/g, '')
    .trim()
    .split(/\s+/);
  const first = nick ?? words[0] ?? '';
  const last = words[words.length - 1] ?? '';
  return `${first[0] ?? ''}${last[0] ?? ''}`;
}

/**
 * Practitioner profile. Real, approved photographs only — until they are supplied, a typographic
 * monogram is shown (never a stock or AI-generated face representing a real person).
 */
export async function PractitionerCard({
  p,
  locale,
  full = false,
  headingLevel = 'h2',
}: {
  p: Practitioner;
  locale: Locale;
  full?: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const t = await getTranslations('practitionersPage');
  const H = headingLevel;
  return (
    <article id={p.slug} className="grid scroll-mt-28 gap-8 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-4">
        {p.photo?.approved ? (
          // eslint-disable-next-line @next/next/no-img-element -- approved local portrait
          <img src={p.photo.src} alt={p.photo.alt[locale]} className="aspect-[4/5] w-full object-cover" />
        ) : (
          <div className="washi-deep relative flex aspect-[4/5] w-full max-w-sm flex-col items-center justify-center overflow-hidden border border-stone">
            <BlossomMark className="absolute -right-10 -bottom-10 h-48 w-48 opacity-[0.12]" petal="var(--color-rose)" />
            <span aria-hidden="true" className="font-display text-7xl text-cedar/80 italic">
              {monogram(p.name)}
            </span>
            <span className="mt-4 text-xs tracking-[0.2em] text-text-muted uppercase">{t('portraitPending')}</span>
          </div>
        )}
      </div>
      <div className="md:col-span-8">
        <H className="font-display text-[length:var(--text-h2)] leading-tight">{p.name}</H>
        <p className="mt-1 text-sm font-semibold tracking-wide text-cedar">{p.credentials}</p>
        <p className="mt-3 font-display text-xl text-rose italic">{p.role[locale]}</p>
        {full ? (
          <div className="mt-6 space-y-5 text-[1.05rem] leading-[1.8]">
            {p.bio[locale].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        ) : (
          <p className="mt-5 text-[1.05rem] leading-[1.8]">{p.shortBio[locale]}</p>
        )}
        {full && p.education[locale].length ? (
          <div className="mt-8">
            <h3 className="eyebrow mb-3">{t('education')}</h3>
            <ul className="space-y-1.5 text-text-muted">
              {p.education[locale].map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {full && p.languages ? (
          <p className="mt-6 text-sm">
            <span className="font-semibold">{t('languages')}:</span> {p.languages[locale]}
          </p>
        ) : null}
      </div>
    </article>
  );
}
