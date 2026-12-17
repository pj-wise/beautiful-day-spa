import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { BookingNotes } from '@/components/booking/BookingNotes';
import { ArtImage } from '@/components/botanical/ArtImage';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { PageHeader } from '@/components/layout/PageHeader';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { treatmentPath } from '@/config/routes';
import { PriceMenu } from '@/features/treatments/PriceMenu';
import { categoryOrder, toCard } from '@/features/treatments/view-models';
import { Link } from '@/i18n/navigation';
import { getContent } from '@/integrations/cms';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'massagePage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/massage-therapy', locale });
}

export default async function MassagePage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const content = getContent();
  const [all, enhancements] = await Promise.all([content.getTreatments(), content.getEnhancements()]);
  const massages = all.filter((x) => x.slug !== 'acupuncture');
  const cards = massages.map((x) => toCard(x, locale));

  return (
    <>
      <PageHeader
        eyebrow={t('massagePage.eyebrow')}
        title={t('massagePage.title')}
        lede={t('massagePage.lede')}
        crumbs={[{ name: t('nav.massageTherapy'), path: '/massage-therapy' }]}
      >
        <div className="mt-8">
          <BookingAction mode="online" location="massage-header" label={t('cta.bookYourMoment')} showSecondary />
        </div>
      </PageHeader>

      {categoryOrder
        .filter((c) => c !== 'acupuncture')
        .map((cat, ci) => {
          const items = cards.filter((c) => c.category === cat);
          if (!items.length) return null;
          return (
            <section
              key={cat}
              aria-labelledby={`cat-${cat}`}
              className={`py-16 lg:py-24 ${ci % 2 ? 'washi-deep' : ''}`}
            >
              <div className="shell">
                <SectionHeading
                  id={`cat-${cat}`}
                  eyebrow={t(`home.discovery.categories.${cat}.label`)}
                  title={t(`home.discovery.categories.${cat}.description`)}
                  size="h3"
                  className="reveal mb-10 max-w-2xl"
                />
                <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <li key={item.slug} className="reveal group">
                      <Link href={treatmentPath(item.slug)} className="block">
                        <div className="frame relative aspect-[4/3] overflow-hidden bg-washi-deep">
                          <ArtImage
                            art={item.art}
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                            className="zoom-soft h-full w-full object-cover"
                          />
                        </div>
                        <h3 className="mt-5 font-display text-[length:var(--text-h3)] leading-tight transition-colors duration-500 group-hover:text-rose">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-text-muted">{item.summary}</p>
                        <p className="mt-3 text-sm text-cedar">
                          {item.durationLabel ? `${t('price.minutes', { count: item.durationLabel })} · ` : ''}
                          {item.fromCash
                            ? `${t('home.discovery.from')} ${item.fromCash} ${t('home.discovery.cashShort')}`
                            : item.priceNote}
                        </p>
                        <span className="ink-link mt-4 inline-block text-sm font-semibold">
                          {t('cta.viewTreatment', { name: item.name })}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

      <section aria-labelledby="customize" className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="customize" className="font-display text-[length:var(--text-h2)]">
              {t('massagePage.customizeTitle')}
            </h2>
            <ol className="mt-8 space-y-5">
              {(['customize1', 'customize2', 'customize3'] as const).map((k, i) => (
                <li key={k} className="flex gap-5">
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-sakura">
                    {i + 1}
                  </span>
                  <span>{t(`massagePage.${k}`)}</span>
                </li>
              ))}
            </ol>
            <h3 className="mt-12 font-display text-[length:var(--text-h3)]">{t('massagePage.privacyTitle')}</h3>
            <p className="mt-3">{t('massagePage.privacy')}</p>
            <BookingNotes className="mt-8" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="sr-only">{t('home.menu.title')}</h2>
            <div className="frame bg-paper/70 p-6 sm:p-10">
              <PriceMenu treatments={all} enhancements={enhancements} compact />
            </div>
          </div>
        </div>
        <BotanicalDivider className="mt-20" />
      </section>
    </>
  );
}
