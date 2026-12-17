import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingNotes } from '@/components/booking/BookingNotes';
import { GiftCertificateButton } from '@/components/booking/ContactLinks';
import { PageHeader } from '@/components/layout/PageHeader';
import { business } from '@/content/business';
import { CertificateCard } from '@/features/gift/CertificateCard';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'giftPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/gift-certificates', locale });
}

export default async function GiftPage(props: LocaleParams) {
  await initPage(props);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        eyebrow={t('giftPage.eyebrow')}
        title={t('giftPage.title')}
        lede={t('giftPage.lede')}
        crumbs={[{ name: t('nav.gifts'), path: '/gift-certificates' }]}
      >
        <div className="mt-8">
          <GiftCertificateButton location="gift-header" size="lg" />
        </div>
        <BookingNotes compact className="mt-5" />
      </PageHeader>

      <section aria-labelledby="steps" className="py-16 lg:py-24">
        <div className="shell grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="steps" className="font-display text-[length:var(--text-h2)]">
              {t('giftPage.stepsTitle')}
            </h2>
            <ol className="mt-8 space-y-6">
              {(['step1', 'step2', 'step3'] as const).map((k, i) => (
                <li key={k} className="flex gap-5">
                  <span aria-hidden="true" className="font-display text-4xl leading-none text-sakura">
                    {i + 1}
                  </span>
                  <span className="pt-1">{t(`giftPage.${k}`)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-10 border-l-2 border-sakura pl-4 text-sm text-text-muted">{t('giftPage.providerNote')}</p>
            <p className="mt-4 text-sm">{t('giftPage.questions', { phone: business.phone.display })}</p>
            <div className="mt-8">
              <GiftCertificateButton location="gift-steps" />
            </div>
          </div>
          <div className="px-2 sm:px-10 lg:col-span-6 lg:col-start-7">
            <CertificateCard />
          </div>
        </div>
      </section>
    </>
  );
}
