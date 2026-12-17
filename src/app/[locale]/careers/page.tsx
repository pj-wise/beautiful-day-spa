import { Mail } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/layout/PageHeader';
import { buttonClass } from '@/components/ui/button';
import { careers } from '@/content/policies';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'careersPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/careers', locale });
}

export default async function CareersPage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const mailto = `mailto:${careers.applyEmail}?subject=${encodeURIComponent(careers.applySubject)}`;

  return (
    <>
      <PageHeader
        eyebrow={t('careersPage.eyebrow')}
        title={t('careersPage.title')}
        lede={t('careersPage.lede')}
        crumbs={[{ name: t('nav.careers'), path: '/careers' }]}
      />
      <section className="py-16 lg:py-24">
        <div className="shell max-w-4xl">
          {!careers.open || careers.positions.length === 0 ? (
            <p className="lede">{t('careersPage.closed')}</p>
          ) : (
            careers.positions.map((p) => (
              <article key={p.id} className="frame bg-paper p-7 sm:p-12">
                <h2 className="font-display text-[length:var(--text-h2)]">{p.title[locale]}</h2>
                <p className="mt-2 font-semibold text-rose">{p.pay[locale]}</p>
                <p className="mt-5 text-[1.075rem]">{p.summary[locale]}</p>
                <div className="mt-10 grid gap-10 md:grid-cols-3">
                  {(
                    [
                      ['offerTitle', p.offer[locale]],
                      ['lookingTitle', p.requirements[locale]],
                      ['dutiesTitle', p.duties[locale]],
                    ] as const
                  ).map(([k, items]) => (
                    <div key={k}>
                      <h3 className="eyebrow mb-3">{t(`careersPage.${k}`)}</h3>
                      <ul className="space-y-2 text-[0.95rem]">
                        {items.map((i) => (
                          <li key={i} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-sakura" />
                            {i}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-10 border-t border-stone pt-8">
                  <h3 className="font-display text-[length:var(--text-h3)]">{t('careersPage.applyTitle')}</h3>
                  <p className="mt-2">
                    {t('careersPage.apply', { email: careers.applyEmail, subject: careers.applySubject })}
                  </p>
                  <a href={mailto} className={buttonClass('primary', 'md', 'mt-6')}>
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {careers.applyEmail}
                  </a>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </>
  );
}
