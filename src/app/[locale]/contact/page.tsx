import { Car, Clock, MapPin, ParkingSquare } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { CallLink, DirectionsLinks, TextLink } from '@/components/booking/ContactLinks';
import { PageHeader } from '@/components/layout/PageHeader';
import { business, openingHours } from '@/content/business';
import { ContactForm } from '@/features/contact/ContactForm';
import { LazyMap } from '@/features/visit/LazyMap';
import { localeTags } from '@/i18n/locales';
import { formatTime, hasUniformHours, upcomingClosures } from '@/lib/hours';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contactPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/contact', locale });
}

export default async function ContactPage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const tag = localeTags[locale];
  const first = openingHours[0]!;
  const dateFmt = new Intl.DateTimeFormat(tag, { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <>
      <PageHeader
        eyebrow={t('contactPage.eyebrow')}
        title={t('contactPage.title')}
        lede={t('contactPage.lede')}
        crumbs={[{ name: t('nav.contact'), path: '/contact' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h2 className="eyebrow mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t('footer.visit')}
              </h2>
              <address className="text-lg not-italic">
                {business.name}
                <br />
                {business.address.street}
                <br />
                {business.address.city}, {business.address.region} {business.address.postalCode}
              </address>
              <DirectionsLinks location="contact" className="mt-2 text-sumi" />
            </div>
            <div>
              <h2 className="eyebrow mb-3">{t('home.visit.contactTitle')}</h2>
              <div className="flex flex-wrap gap-x-8 text-sumi">
                <CallLink location="contact" />
                <TextLink location="contact" />
              </div>
              <p className="mt-2 text-sm text-text-muted">{t('booking.dontEmail')}</p>
            </div>
            <div>
              <h2 className="eyebrow mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {t('home.visit.hoursTitle')}
              </h2>
              {hasUniformHours() ? (
                <p>
                  {t('home.visit.everyDay')}: {formatTime(first.opens, tag)} – {formatTime(first.closes, tag)}
                </p>
              ) : null}
              <p className="mt-3 text-sm font-semibold text-cedar">{t('home.visit.closuresTitle')}</p>
              <ul className="mt-1 text-sm text-text-muted">
                {upcomingClosures().map((c) => (
                  <li key={c.id}>
                    {c.name[locale]} · {dateFmt.format(c.date)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <LazyMap />
          </div>
        </div>
      </section>

      <section id="parking" aria-labelledby="parking-title" className="washi-deep scroll-mt-24 py-16 lg:py-24">
        <div className="shell">
          <h2 id="parking-title" className="flex items-center gap-4 font-display text-[length:var(--text-h2)]">
            <Car className="h-8 w-8 text-rose" aria-hidden="true" />
            {t('contactPage.parkingTitle')}
          </h2>
          <p className="lede measure mt-4">{t('contactPage.parkingIntro')}</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {([1, 2] as const).map((n) => (
              <div key={n} className="frame bg-paper p-7">
                <h3 className="flex items-center gap-3 font-display text-[length:var(--text-h3)]">
                  <ParkingSquare className="h-6 w-6 text-sage-ink" aria-hidden="true" />
                  {t(`contactPage.parkingOption${n}`)}
                </h3>
                <p className="mt-3">{t(`contactPage.parkingOption${n}Body`)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-text-muted">{t('contactPage.parkingStreet')}</p>
        </div>
      </section>

      <section aria-labelledby="form-title" className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="form-title" className="font-display text-[length:var(--text-h2)]">
              {t('contactPage.formTitle')}
            </h2>
            <p className="mt-4">{t('contactPage.formIntro')}</p>
            <p className="mt-4 border-l-2 border-sakura pl-4 text-sm text-text-muted">{t('contactPage.formMedical')}</p>
            <p className="mt-4 text-sm text-text-muted">{t('booking.dontEmail')}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
