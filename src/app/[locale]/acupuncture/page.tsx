import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { ArtImage } from '@/components/botanical/ArtImage';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { PageHeader } from '@/components/layout/PageHeader';
import { JsonLd } from '@/components/seo/JsonLd';
import { business } from '@/content/business';
import { PractitionerCard } from '@/features/practitioners/PractitionerCard';
import { getContent } from '@/integrations/cms';
import { formatPrice } from '@/lib/format';
import { serviceJsonLd } from '@/lib/jsonld';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'acupuncturePage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/acupuncture', locale });
}

export default async function AcupuncturePage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const content = getContent();
  const [acu, practitioners, faqs] = await Promise.all([
    content.getTreatment('acupuncture'),
    content.getPractitioners(),
    content.getFaqs(),
  ]);
  if (!acu) return null;
  const price = acu.prices[0];
  const insurance = faqs.find((f) => f.id === 'insurance');

  return (
    <>
      <JsonLd data={serviceJsonLd(acu, locale, '/acupuncture')} />
      <PageHeader
        eyebrow={t('acupuncturePage.eyebrow')}
        title={t('acupuncturePage.title')}
        lede={t('acupuncturePage.lede')}
        crumbs={[{ name: t('nav.acupuncture'), path: '/acupuncture' }]}
        aside={
          price ? (
            <div className="frame bg-paper p-7">
              <p className="font-display text-5xl text-sumi">
                {price.flat !== undefined ? formatPrice(price.flat, locale) : null}
              </p>
              <p className="mt-2 text-sm text-cedar">
                {t('price.flat')} ·{' '}
                {t('price.minutesRange', { min: price.durationMin, max: price.durationMax ?? price.durationMin })}
              </p>
              {price.note ? <p className="mt-3 text-sm text-text-muted">{price.note[locale]}</p> : null}
              <div className="mt-6">
                <BookingAction mode={acu.booking.mode} treatment="acupuncture" location="acupuncture-header" />
              </div>
              <p className="mt-4 text-sm text-text-muted">
                {t('home.acupuncture.newClients', { phone: business.phone.display })}
              </p>
            </div>
          ) : null
        }
      />

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 text-[1.075rem] leading-[1.85] lg:col-span-7">
            {acu.body[locale].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <h2 className="!mt-14 font-display text-[length:var(--text-h2)]">{t('treatment.whatToExpect')}</h2>
            <ol className="space-y-5">
              {acu.ritual[locale].map((step, i) => (
                <li key={i} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sakura text-sm font-semibold text-rose"
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="mask-arch reveal-mask relative aspect-[10/13] overflow-hidden bg-washi-deep">
              <ArtImage art="ink" sizes="(min-width: 1024px) 30vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="acu-info" className="washi-deep py-16 lg:py-24">
        <h2 id="acu-info" className="sr-only">
          {t('treatment.goodToKnow')}
        </h2>
        <div className="shell grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-[length:var(--text-h3)]">{t('acupuncturePage.herbsTitle')}</h3>
            <p className="mt-3">{t('acupuncturePage.herbs')}</p>
          </div>
          {insurance ? (
            <div>
              <h3 className="font-display text-[length:var(--text-h3)]">{t('acupuncturePage.insuranceTitle')}</h3>
              {insurance.answer[locale].map((a, i) => (
                <p key={i} className="mt-3">
                  {a}
                </p>
              ))}
            </div>
          ) : null}
          <div>
            <h3 className="font-display text-[length:var(--text-h3)]">{t('acupuncturePage.cancelTitle')}</h3>
            <p className="mt-3">{t('acupuncturePage.cancel')}</p>
          </div>
        </div>
        <div className="shell mt-12">
          <ul className="space-y-3">
            {acu.notes[locale].map((n, i) => (
              <li key={i} className="flex gap-3">
                <BlossomMark className="mt-1.5 h-3.5 w-3.5 shrink-0" petal="var(--color-sakura)" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl border-l-2 border-sage pl-4 text-sm text-text-muted">
            {t('acupuncturePage.responsible')}
          </p>
        </div>
      </section>

      <section aria-labelledby="acu-practitioners" className="py-16 lg:py-24">
        <div className="shell">
          <h2 id="acu-practitioners" className="font-display text-[length:var(--text-h2)]">
            {t('acupuncturePage.practitionersTitle')}
          </h2>
          <BotanicalDivider align="left" className="my-10 !justify-start" />
          <div className="space-y-20">
            {practitioners.map((p) => (
              <PractitionerCard key={p.slug} p={p} locale={locale} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
