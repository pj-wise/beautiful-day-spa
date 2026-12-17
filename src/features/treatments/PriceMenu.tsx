import { getLocale, getTranslations } from 'next-intl/server';
import type { Enhancement, PriceOption, Treatment } from '@/content/types';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';
import { formatPrice } from '@/lib/format';
import { treatmentPath } from '@/config/routes';

type Row = { treatment: Treatment; price: PriceOption };

function rowsFor(treatments: Treatment[], minutes: number): Row[] {
  return treatments.flatMap((treatment) =>
    treatment.prices
      .filter((p) => p.durationMin === minutes && treatment.slug !== 'acupuncture')
      .map((price) => ({ treatment, price })),
  );
}

type Labels = { cash: string; other: string };

function Heads({ labels }: { labels: Labels }) {
  return (
    <div
      aria-hidden="true"
      className="mb-2 flex justify-end gap-6 text-[0.7rem] font-semibold tracking-[0.18em] text-cedar uppercase"
    >
      <span className="w-16 text-right">{labels.cash}</span>
      <span className="w-16 text-right">{labels.other}</span>
    </div>
  );
}

type PriceRowProps = {
  name: string;
  href?: string;
  sub?: string;
  cash?: number;
  other?: number;
  flat?: number;
  labels: Labels;
  fp: (n: number) => string;
};

function PriceRow({ name, href, sub, cash, other, flat, labels, fp }: PriceRowProps) {
  return (
    <li className="py-3">
      <div className="flex items-baseline">
        <span className="min-w-0">
          {href ? (
            <Link href={href} className="font-display text-[1.3rem] leading-tight text-sumi hover:text-rose">
              {name}
            </Link>
          ) : (
            <span className="font-display text-[1.3rem] leading-tight text-sumi">{name}</span>
          )}
        </span>
        <span aria-hidden="true" className="leader" />
        {flat !== undefined ? (
          <span className="w-16 text-right font-semibold tabular-nums">{fp(flat)}</span>
        ) : (
          <span className="flex gap-6 tabular-nums">
            <span className="w-16 text-right font-semibold">
              <span className="sr-only">{labels.cash}: </span>
              {cash !== undefined ? fp(cash) : '—'}
            </span>
            <span className="w-16 text-right text-text-muted">
              <span className="sr-only">{labels.other}: </span>
              {other !== undefined ? fp(other) : '—'}
            </span>
          </span>
        )}
      </div>
      {sub ? <p className="mt-1 max-w-md text-sm text-text-muted">{sub}</p> : null}
    </li>
  );
}

/**
 * Restaurant-style price list rendered from published prices only. Treatments without a published
 * price (deep tissue, couples) appear with their factual pricing note — no figure is calculated.
 */
export async function PriceMenu({
  treatments,
  enhancements,
  compact = false,
}: {
  treatments: Treatment[];
  enhancements: Enhancement[];
  compact?: boolean;
}) {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const fp = (n: number) => formatPrice(n, locale);
  const sixty = rowsFor(treatments, 60);
  const thirty = rowsFor(treatments, 30);
  const noted = treatments.filter((x) => x.prices.length === 0 && x.priceNote);
  const acu = treatments.find((x) => x.slug === 'acupuncture');
  const acuPrice = acu?.prices[0];

  const labels = { cash: t('price.cash'), other: t('price.other') };

  return (
    <div className={`grid gap-14 ${compact ? '' : 'lg:grid-cols-2 lg:gap-20'}`}>
      <div>
        <section aria-labelledby="menu-sixty">
          <h3 id="menu-sixty" className="eyebrow mb-4 border-b border-stone pb-3 !text-sumi">
            {t('home.menu.sixty')}
          </h3>
          <Heads labels={labels} />
          <ul className="divide-y divide-stone-light">
            {sixty.map(({ treatment, price }) => (
              <PriceRow
                labels={labels}
                fp={fp}
                key={price.id}
                name={treatment.name[locale]}
                href={treatmentPath(treatment.slug)}
                sub={price.booking === 'call' ? t('booking.modeCall') : undefined}
                cash={price.cash}
                other={price.other}
              />
            ))}
            {noted.map((x) => (
              <li key={x.slug} className="py-3">
                <Link
                  href={treatmentPath(x.slug)}
                  className="font-display text-[1.3rem] leading-tight text-sumi hover:text-rose"
                >
                  {x.name[locale]}
                </Link>
                <p className="mt-1 max-w-md text-sm text-text-muted">{x.priceNote?.[locale]}</p>
              </li>
            ))}
          </ul>
        </section>

        {thirty.length ? (
          <section aria-labelledby="menu-thirty" className="mt-12">
            <h3 id="menu-thirty" className="eyebrow mb-1 border-b border-stone pb-3 !text-sumi">
              {t('home.menu.thirty')}
            </h3>
            <p className="mt-3 mb-4 text-sm text-text-muted">{t('home.menu.thirtyNote')}</p>
            <Heads labels={labels} />
            <ul className="divide-y divide-stone-light">
              {thirty.map(({ treatment, price }) => (
                <PriceRow
                  key={price.id}
                  labels={labels}
                  fp={fp}
                  name={treatment.name[locale]}
                  cash={price.cash}
                  other={price.other}
                />
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <div>
        {acu && acuPrice ? (
          <section aria-labelledby="menu-acu">
            <h3 id="menu-acu" className="eyebrow mb-4 border-b border-stone pb-3 !text-sumi">
              {t('home.menu.acupunctureTitle')}
            </h3>
            <ul>
              <PriceRow
                labels={labels}
                fp={fp}
                name={acu.name[locale]}
                href="/acupuncture"
                sub={`${t('price.minutesRange', { min: acuPrice.durationMin, max: acuPrice.durationMax ?? acuPrice.durationMin })} · ${t('booking.modeCallOrText')}`}
                flat={acuPrice.flat}
              />
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="menu-enh" className="mt-12">
          <h3 id="menu-enh" className="eyebrow mb-4 border-b border-stone pb-3 !text-sumi">
            {t('home.menu.enhancementsTitle')}
          </h3>
          <ul className="divide-y divide-stone-light">
            {enhancements.map((e) => (
              <li key={e.id} className="py-3">
                <div className="flex items-baseline">
                  <span className="font-display text-[1.2rem] text-sumi">{e.name[locale]}</span>
                  <span aria-hidden="true" className="leader" />
                  <span className="w-16 text-right font-semibold tabular-nums">
                    <span className="sr-only">{t('price.add')} </span>+{fp(e.price)}
                  </span>
                </div>
                {e.note ? <p className="mt-1 text-sm text-text-muted">{e.note[locale]}</p> : null}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 space-y-2 border-l-2 border-sakura pl-5 text-sm text-text-muted">
          <p>{t('home.menu.longer')}</p>
          <p>{t('home.menu.verifyNote')}</p>
        </div>
      </div>
    </div>
  );
}
