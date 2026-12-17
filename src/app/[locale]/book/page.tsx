import { CalendarHeart, Hourglass, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { BookingNotes } from '@/components/booking/BookingNotes';
import { CallLink, TextLink } from '@/components/booking/ContactLinks';
import { PageHeader } from '@/components/layout/PageHeader';
import { treatmentPath } from '@/config/routes';
import { business, openingHours } from '@/content/business';
import { cancellationPolicy } from '@/content/policies';
import { Link } from '@/i18n/navigation';
import { localeTags } from '@/i18n/locales';
import { getContent } from '@/integrations/cms';
import { formatTime } from '@/lib/hours';
import { initPage, type LocaleParams } from '@/lib/page';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'bookPage' });
  return pageMetadata({ title: t('metaTitle'), description: t('metaDescription'), path: '/book', locale });
}

export default async function BookPage(props: LocaleParams) {
  const locale = await initPage(props);
  const t = await getTranslations();
  const treatments = await getContent().getTreatments();
  const first = openingHours[0]!;
  const tag = localeTags[locale];
  const modeKey = {
    online: 'modeOnline',
    call: 'modeCall',
    'call-or-text': 'modeCallOrText',
    'availability-only': 'modeAvailability',
  } as const;

  return (
    <>
      <PageHeader
        eyebrow={t('bookPage.eyebrow')}
        title={t('bookPage.title')}
        lede={t('bookPage.lede')}
        crumbs={[{ name: t('nav.bookPage'), path: '/book' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="shell grid gap-6 md:grid-cols-3">
          <div className="frame flex flex-col bg-paper p-7">
            <CalendarHeart className="h-7 w-7 text-rose" aria-hidden="true" />
            <h2 className="mt-4 font-display text-[length:var(--text-h3)]">{t('bookPage.onlineTitle')}</h2>
            <p className="mt-3 flex-1">{t('bookPage.onlineBody')}</p>
            <div className="mt-6">
              <BookingAction mode="online" location="book-page" label={t('cta.bookOnline')} />
            </div>
            <BookingNotes className="mt-6" />
          </div>
          <div className="frame flex flex-col bg-paper p-7">
            <Phone className="h-7 w-7 text-rose" aria-hidden="true" />
            <h2 className="mt-4 font-display text-[length:var(--text-h3)]">{t('bookPage.phoneTitle')}</h2>
            <p className="mt-3 flex-1">{t('bookPage.phoneBody')}</p>
            <div className="mt-6 flex flex-col items-start text-sumi">
              <CallLink location="book-page" />
              <TextLink location="book-page" />
            </div>
          </div>
          <div className="frame flex flex-col bg-paper p-7">
            <Hourglass className="h-7 w-7 text-rose" aria-hidden="true" />
            <h2 className="mt-4 font-display text-[length:var(--text-h3)]">{t('bookPage.walkInTitle')}</h2>
            <p className="mt-3 flex-1">{t('bookPage.walkInBody')}</p>
            <div className="mt-6">
              <BookingAction mode="availability-only" location="book-page-30" variant="secondary" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="table-title" className="washi-deep py-16 lg:py-24">
        <div className="shell">
          <h2 id="table-title" className="font-display text-[length:var(--text-h2)]">
            {t('bookPage.tableTitle')}
          </h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-cedar-soft text-xs tracking-[0.16em] text-cedar uppercase">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    {t('nav.treatments')}
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    {t('treatment.howToBook')}
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    <span className="sr-only">{t('cta.bookNow')}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone">
                {treatments.map((tr) => (
                  <tr key={tr.slug}>
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <Link href={treatmentPath(tr.slug)} className="font-display text-xl hover:text-rose">
                        {tr.name[locale]}
                      </Link>
                    </th>
                    <td className="py-4 pr-4">{t(`booking.${modeKey[tr.booking.mode]}`)}</td>
                    <td className="py-4 text-right">
                      <BookingAction
                        mode={tr.booking.mode}
                        treatment={tr.slug}
                        location="book-table"
                        variant="ghost"
                        size="sm"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="before-title" className="py-16 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <h2 id="before-title" className="font-display text-[length:var(--text-h2)] lg:col-span-4">
            {t('bookPage.beforeTitle')}
          </h2>
          <div className="space-y-4 lg:col-span-7 lg:col-start-6">
            <p>
              {t('bookPage.hoursNote', { open: formatTime(first.opens, tag), close: formatTime(first.closes, tag) })}
            </p>
            {cancellationPolicy.summary[locale].map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              <Link href="/etiquette-faq" className="ink-link font-semibold">
                {t('cta.faq')}
              </Link>
            </p>
            <p className="sr-only">{business.phone.display}</p>
          </div>
        </div>
      </section>
    </>
  );
}
