import { Plus } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { PageHeader } from '@/components/layout/PageHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import type { Faq } from '@/content/types';
import { cancellationPolicy } from '@/content/policies';
import { getContent } from '@/integrations/cms';
import { faqJsonLd } from '@/lib/jsonld';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

const groups: Faq['group'][] = ['general', 'massage', 'booking', 'acupuncture', 'visit'];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faqPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/etiquette-faq', locale });
}

export default async function FaqPage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const faqs = await getContent().getFaqs();

  return (
    <>
      <JsonLd data={faqJsonLd(faqs.map((f) => ({ q: f.question[locale], a: f.answer[locale].join(' ') })))} />
      <PageHeader
        eyebrow={t('faqPage.eyebrow')}
        title={t('faqPage.title')}
        lede={t('faqPage.lede')}
        crumbs={[{ name: t('nav.faq'), path: '/etiquette-faq' }]}
      />

      <div className="shell grid gap-14 py-16 lg:grid-cols-12 lg:py-24">
        <nav aria-label={t('faqPage.eyebrow')} className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-stone">
            {groups.map((g) =>
              faqs.some((f) => f.group === g) ? (
                <li key={g}>
                  <a
                    href={`#faq-${g}`}
                    className="-ml-px block border-l border-transparent py-2 pl-5 text-sm text-text-muted hover:border-rose hover:text-rose"
                  >
                    {t(`faqPage.groups.${g}`)}
                  </a>
                </li>
              ) : null,
            )}
            <li>
              <a
                href="#policy"
                className="-ml-px block border-l border-transparent py-2 pl-5 text-sm text-text-muted hover:border-rose hover:text-rose"
              >
                {t('faqPage.policyTitle')}
              </a>
            </li>
          </ul>
        </nav>

        <div className="space-y-16 lg:col-span-8 lg:col-start-5">
          {groups.map((g) => {
            const items = faqs.filter((f) => f.group === g);
            if (!items.length) return null;
            return (
              <section key={g} id={`faq-${g}`} aria-labelledby={`faq-${g}-title`} className="scroll-mt-28">
                <h2 id={`faq-${g}-title`} className="eyebrow mb-4">
                  {t(`faqPage.groups.${g}`)}
                </h2>
                <div className="divide-y divide-stone border-y border-stone">
                  {items.map((f) => (
                    <details key={f.id} id={f.id} className="group scroll-mt-28">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                        <span className="font-display text-[1.45rem] leading-snug">{f.question[locale]}</span>
                        <Plus
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-rose transition-transform duration-500 group-open:rotate-45"
                        />
                      </summary>
                      <div className="space-y-3 pb-6 text-[1.05rem] leading-[1.8] text-sumi-soft">
                        {f.answer[locale].map((a, i) => (
                          <p key={i}>{a}</p>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}

          <section id="policy" aria-labelledby="policy-title" className="frame scroll-mt-28 bg-paper p-7 sm:p-10">
            <h2 id="policy-title" className="font-display text-[length:var(--text-h3)]">
              {t('faqPage.policyTitle')}
            </h2>
            <div className="mt-4 space-y-3">
              {cancellationPolicy.summary[locale].map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <BookingAction mode="online" location="faq" showSecondary />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
