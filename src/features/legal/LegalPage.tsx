import { getTranslations } from 'next-intl/server';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import type { LegalSection } from '@/content/legal';
import { legalUpdated } from '@/content/legal';
import { localeTags, type Locale } from '@/i18n/locales';

export async function LegalPage({
  title,
  path,
  sections,
  locale,
}: {
  title: string;
  path: string;
  sections: LegalSection[];
  locale: Locale;
}) {
  const t = await getTranslations('legal');
  const date = new Intl.DateTimeFormat(localeTags[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${legalUpdated}T00:00:00Z`),
  );
  return (
    <article className="washi pt-28 pb-20 lg:pt-36">
      <div className="shell max-w-3xl">
        <Breadcrumbs items={[{ name: title, path }]} />
        <h1 className="mt-10 font-display text-[length:var(--text-h1)]">{title}</h1>
        <p className="mt-4 text-sm text-text-muted">{t('updated', { date })}</p>
        <p className="mt-6 border-l-2 border-sakura pl-4 text-sm text-text-muted">{t('reviewNote')}</p>
        <nav aria-label={title} className="mt-10">
          <ol className="grid gap-1 text-sm sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="ink-link inline-flex min-h-9 items-center">
                  {s.heading[locale]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-12 space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
              <h2 id={`${s.id}-h`} className="font-display text-[length:var(--text-h3)]">
                {s.heading[locale]}
              </h2>
              <div className="mt-4 space-y-4 leading-[1.8]">
                {s.body[locale].map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
