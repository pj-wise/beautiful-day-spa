import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { PageHeader } from '@/components/layout/PageHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import { PractitionerCard } from '@/features/practitioners/PractitionerCard';
import { getContent } from '@/integrations/cms';
import { personJsonLd } from '@/lib/jsonld';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'practitionersPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/practitioners', locale });
}

export default async function PractitionersPage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const practitioners = await getContent().getPractitioners();
  const chapters = [1, 2, 3, 4] as const;

  return (
    <>
      <JsonLd data={practitioners.map((p) => personJsonLd(p, locale))} />
      <PageHeader
        eyebrow={t('practitionersPage.eyebrow')}
        title={t('practitionersPage.title')}
        lede={t('practitionersPage.lede')}
        crumbs={[{ name: t('nav.practitioners'), path: '/practitioners' }]}
      />

      <section aria-labelledby="story" className="washi-deep py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t('home.story.eyebrow')}</p>
            <h2 id="story" className="mt-4 font-display text-[length:var(--text-h2)]">
              {t('home.story.title')}
            </h2>
            <blockquote className="mt-8 border-l-2 border-sakura pl-5 font-display text-2xl text-rose italic">
              “{t('home.story.quote')}”
            </blockquote>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {chapters.map((n) => (
              <li key={n} className="border-t border-stone pt-5">
                <h3 className="font-display text-xl text-cedar">{t(`home.story.chapter${n}Year`)}</h3>
                <p className="mt-2">{t(`home.story.chapter${n}`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label={t('acupuncturePage.practitionersTitle')} className="py-16 lg:py-24">
        <div className="shell space-y-24">
          {practitioners.map((p) => (
            <PractitionerCard key={p.slug} p={p} locale={locale} full />
          ))}
        </div>
      </section>

      <section aria-labelledby="therapists" className="washi-deep py-16 lg:py-24">
        <div className="shell max-w-3xl text-center">
          <BotanicalDivider className="mb-10" />
          <h2 id="therapists" className="font-display text-[length:var(--text-h2)]">
            {t('practitionersPage.therapistsTitle')}
          </h2>
          <p className="lede mx-auto mt-6">{t('practitionersPage.therapists')}</p>
          <div className="mt-10 flex justify-center">
            <BookingAction mode="online" location="practitioners" label={t('cta.bookYourMoment')} showSecondary />
          </div>
        </div>
      </section>
    </>
  );
}
