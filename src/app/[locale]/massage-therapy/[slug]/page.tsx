import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { BookingAction } from '@/components/booking/BookingAction';
import { BookingNotes } from '@/components/booking/BookingNotes';
import { ArtImage } from '@/components/botanical/ArtImage';
import { BlossomMark } from '@/components/botanical/BlossomMark';
import { BotanicalDivider } from '@/components/botanical/BotanicalDivider';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { treatmentPath } from '@/config/routes';
import { getTreatment, isTreatmentSlug, massageSlugs } from '@/content/treatments';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';
import { formatPrice } from '@/lib/format';
import { serviceJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/seo';
import { setRequestLocale } from 'next-intl/server';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => massageSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const tr = getTreatment(slug);
  if (!tr) return {};
  return pageMetadata({
    title: tr.seo.title[locale],
    description: tr.seo.description[locale],
    path: treatmentPath(tr.slug),
    locale,
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isTreatmentSlug(slug) || slug === 'acupuncture') notFound();
  const tr = getTreatment(slug)!;
  const t = await getTranslations();
  const fp = (n: number) => formatPrice(n, locale);
  const path = treatmentPath(tr.slug);
  const modeKey = {
    online: 'modeOnline',
    call: 'modeCall',
    'call-or-text': 'modeCallOrText',
    'availability-only': 'modeAvailability',
  } as const;

  return (
    <>
      <JsonLd data={serviceJsonLd(tr, locale, path)} />
      <article>
        <header className="washi relative overflow-hidden pt-28 lg:pt-36">
          <div className="shell">
            <Breadcrumbs
              items={[
                { name: t('nav.massageTherapy'), path: '/massage-therapy' },
                { name: tr.name[locale], path },
              ]}
            />
          </div>
          <div className="shell mt-10 grid gap-12 pb-16 lg:grid-cols-12 lg:items-center lg:pb-24">
            <div className="lg:col-span-6">
              <p className="eyebrow">{t(`home.discovery.categories.${tr.category}.label`)}</p>
              <h1 className="mt-5 font-display text-[length:var(--text-h1)]">{tr.name[locale]}</h1>
              <p className="mt-4 font-display text-2xl text-rose italic">{tr.tagline[locale]}</p>
              <p className="lede measure mt-6">{tr.summary[locale]}</p>
              <div className="mt-8">
                <BookingAction
                  mode={tr.booking.mode}
                  treatment={tr.slug}
                  location="treatment-header"
                  showSecondary={tr.booking.mode === 'online'}
                />
              </div>
            </div>
            <div className="reveal-mask lg:col-span-5 lg:col-start-8">
              <div
                className={`relative aspect-[4/5] overflow-hidden bg-washi-deep ${tr.art === 'couples-room' ? 'frame' : 'mask-arch'}`}
              >
                <ArtImage
                  art={tr.art}
                  alt={tr.art === 'couples-room' ? t('home.couples.caption') : ''}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </header>

        <div className="shell grid gap-14 py-16 lg:grid-cols-12 lg:py-24">
          <div className="space-y-6 text-[1.075rem] leading-[1.85] lg:col-span-7">
            {tr.body[locale].map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <h2 className="!mt-14 font-display text-[length:var(--text-h2)]">{t('treatment.whatToExpect')}</h2>
            <ol className="space-y-5">
              {tr.ritual[locale].map((step, i) => (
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

            {tr.notes[locale].length ? (
              <>
                <h2 className="!mt-14 font-display text-[length:var(--text-h2)]">{t('treatment.goodToKnow')}</h2>
                <ul className="space-y-3">
                  {tr.notes[locale].map((n, i) => (
                    <li key={i} className="flex gap-3">
                      <BlossomMark className="mt-1.5 h-3.5 w-3.5 shrink-0" petal="var(--color-sakura)" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="pricing-title">
            <div className="frame sticky top-28 bg-paper p-7">
              <h2 id="pricing-title" className="eyebrow !text-sumi">
                {t('treatment.pricing')}
              </h2>
              {tr.prices.length ? (
                <dl className="mt-5 divide-y divide-stone-light">
                  {tr.prices.map((p) => (
                    <div key={p.id} className="py-4">
                      <dt className="font-display text-xl">{t('price.minutes', { count: p.durationMin })}</dt>
                      <dd className="mt-1">
                        {p.cash !== undefined ? (
                          <p className="flex justify-between gap-4">
                            <span className="text-text-muted">{t('price.cash')}</span>
                            <span className="font-semibold tabular-nums">{fp(p.cash)}</span>
                          </p>
                        ) : null}
                        {p.other !== undefined ? (
                          <p className="flex justify-between gap-4">
                            <span className="text-text-muted">{t('price.other')}</span>
                            <span className="tabular-nums">{fp(p.other)}</span>
                          </p>
                        ) : null}
                        <p className="mt-1 text-sm text-cedar">{t(`booking.${modeKey[p.booking]}`)}</p>
                        {p.note ? <p className="mt-1 text-sm text-text-muted">{p.note[locale]}</p> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {tr.priceNote ? <p className="mt-4 text-sm">{tr.priceNote[locale]}</p> : null}

              <h2 className="eyebrow mt-8 !text-sumi">{t('treatment.howToBook')}</h2>
              {tr.booking.note ? <p className="mt-3 text-sm">{tr.booking.note[locale]}</p> : null}
              <div className="mt-5">
                <BookingAction
                  mode={tr.booking.mode}
                  treatment={tr.slug}
                  location="treatment-aside"
                  className="w-full [&>a]:w-full"
                />
              </div>
              {tr.booking.mode === 'online' ? <BookingNotes compact className="mt-5" /> : null}
            </div>
          </aside>
        </div>
      </article>

      <section aria-labelledby="related-title" className="washi-deep py-16 lg:py-24">
        <div className="shell">
          <BotanicalDivider align="left" className="mb-8 !justify-start" />
          <h2 id="related-title" className="font-display text-[length:var(--text-h2)]">
            {t('treatment.related')}
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {tr.related.map((s) => {
              const r = getTreatment(s);
              if (!r) return null;
              return (
                <li key={s}>
                  <Link href={treatmentPath(s)} className="group block border-t border-stone pt-6">
                    <span className="block font-display text-[length:var(--text-h3)] group-hover:text-rose">
                      {r.name[locale]}
                    </span>
                    <span className="mt-2 block text-text-muted">{r.tagline[locale]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
